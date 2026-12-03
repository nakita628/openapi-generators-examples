import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        'status[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['created', 'executed', 'failed'])),
          )
          .exactOptional(),
        'order_type[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['subscription_creation', 'subscription_amendment', 'one_off'])),
          )
          .exactOptional(),
        'execution_mode[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['execute_in_lago', 'order_only'])),
          )
          .exactOptional(),
        'customer_id[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .meta({ examples: [['1a901a90-1a90-1a90-1a90-1a901a901a90']] })
          .exactOptional(),
        'number[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['OR-2026-0001', 'OR-2026-0002']] })
          .exactOptional(),
        'order_form_number[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['OF-2026-0001']] })
          .exactOptional(),
        'quote_number[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['QT-2026-0001']] })
          .exactOptional(),
        'owner_id[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .meta({ examples: [['1a901a90-1a90-1a90-1a90-1a901a901a90']] })
          .exactOptional(),
        search_term: z
          .string()
          .meta({ examples: ['OR-2026'] })
          .exactOptional(),
        executed_at_from: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2026-01-01T00:00:00Z'] })
          .exactOptional(),
        executed_at_to: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2026-12-31T23:59:59Z'] })
          .exactOptional(),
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
    validator(
      'param',
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    ),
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
    validator(
      'param',
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    ),
    validator('json', OrderExecuteInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
