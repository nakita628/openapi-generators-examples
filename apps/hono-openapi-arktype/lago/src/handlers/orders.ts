import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  OrdersPaginatedSchema,
  OrderSchema,
  OrderExecuteInputSchema,
  UnauthorizedResponse,
  ForbiddenResponse,
  UnprocessableEntityResponse,
  NotFoundResponse,
} from '../components'

export const ordersHandler = new Hono()
  .get(
    '/orders',
    describeRoute({
      tags: ['orders'],
      summary: 'List all orders',
      description: 'This endpoint is used to list all existing orders.\nThis is a premium feature.',
      operationId: 'findAllOrders',
      responses: {
        '200': {
          description: 'Orders',
          content: { 'application/json': { schema: resolver(OrdersPaginatedSchema) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'status[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'created' | 'executed' | 'failed'").array(),
        ),
        'order_type[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'subscription_creation' | 'subscription_amendment' | 'one_off'").array(),
        ),
        'execution_mode[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'execute_in_lago' | 'order_only'").array(),
        ),
        'customer_id[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'number[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'order_form_number[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'quote_number[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'owner_id[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'search_term?': 'string',
        'executed_at_from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'executed_at_to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orders/:lago_id',
    describeRoute({
      tags: ['orders'],
      summary: 'Retrieve an order',
      description:
        'This endpoint retrieves a specific order, along with the `billing_snapshot` its execution applies and the `execution_record` of what it produced.\nThis is a premium feature.',
      operationId: 'findOrder',
      responses: {
        '200': {
          description: 'Order',
          content: { 'application/json': { schema: resolver(OrderSchema) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', type({ lago_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/:lago_id/execute',
    describeRoute({
      tags: ['orders'],
      summary: 'Execute an order',
      description:
        "This endpoint carries out an order on demand, without waiting for its `execute_at` schedule. It runs synchronously, so the response carries the resulting status and, when the execution fails, the reason it failed.\nAn `execute_in_lago` order applies the quoted deal, creating the subscriptions, coupons, wallets or one-off invoice it describes; an `order_only` order is simply marked as executed. What the execution produced is listed in `execution_record`.\nExecuting is idempotent: an order that has already been executed is returned untouched. An order whose previous execution failed is executed again, and a `422` is returned when the order carries no execution mode and none is provided in the body.\nRestating an `execution_mode` that differs from the one stored on the order updates it first, which only succeeds while the order is still `created`: a `failed` order can be retried, but not switched to another mode. That update also re-validates the order's own `execute_at` against the day the quoted deal stops being executable, so a `422` is possible even though no date was sent. An order carrying no `execute_at` is not bounded that way, and a deal whose term has passed then only fails when the execution runs.\nA `404` is not limited to an unknown order: when the execution cannot find a catalog record the quote pinned, such as a deleted plan, charge, coupon or the subscription being amended, the missing resource is reported as a `404` and the order is left `failed`.\nConcurrency is reported two ways. A mode change losing the race on the quote comes back as a `422` validation error, while the execution itself losing it comes back as a `422` carrying a lock code, because a scheduled execution relies on that error to be retried.\nThis is a premium feature.",
      operationId: 'executeOrder',
      responses: {
        '200': {
          description: 'Order executed',
          content: { 'application/json': { schema: resolver(OrderSchema) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('param', type({ lago_id: 'string.uuid' })),
    validator('json', OrderExecuteInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
