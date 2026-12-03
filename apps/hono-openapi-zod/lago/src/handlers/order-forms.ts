import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  OrderFormsPaginatedSchema,
  OrderFormSchema,
  OrderFormMarkAsSignedInputSchema,
  UnauthorizedResponse,
  ForbiddenResponse,
  UnprocessableEntityResponse,
  NotFoundResponse,
} from '../components'

export const orderFormsHandler = new Hono()
  .get(
    '/order_forms',
    describeRoute({
      tags: ['order_forms'],
      summary: 'List all order forms',
      description:
        'This endpoint is used to list all existing order forms.\nThis is a premium feature.',
      operationId: 'findAllOrderForms',
      responses: {
        '200': {
          description: 'Order forms',
          content: { 'application/json': { schema: resolver(OrderFormsPaginatedSchema) } },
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
            z.array(z.enum(['generated', 'signed', 'expired', 'voided'])),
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
          .meta({ examples: [['OF-2026-0001', 'OF-2026-0002']] })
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
          .meta({ examples: ['OF-2026'] })
          .exactOptional(),
        created_at_from: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2026-01-01T00:00:00Z'] })
          .exactOptional(),
        created_at_to: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2026-12-31T23:59:59Z'] })
          .exactOptional(),
        expires_at_from: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2026-01-01T00:00:00Z'] })
          .exactOptional(),
        expires_at_to: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2026-12-31T23:59:59Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/order_forms/:lago_id',
    describeRoute({
      tags: ['order_forms'],
      summary: 'Retrieve an order form',
      description: 'This endpoint retrieves a specific order form.\nThis is a premium feature.',
      operationId: 'findOrderForm',
      responses: {
        '200': {
          description: 'Order form',
          content: { 'application/json': { schema: resolver(OrderFormSchema) } },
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
    '/order_forms/:lago_id/mark_as_signed',
    describeRoute({
      tags: ['order_forms'],
      summary: 'Mark an order form as signed',
      description:
        "This endpoint records the customer's signature on an order form, and creates the order that carries the quoted deal out.\nOnly a `generated` order form can be signed, so a `422` is returned once the order form has been signed, has expired or has been voided.\nAn `execute_at` landing on or after the day the quoted deal stops being executable is rejected as well, so the order can never be scheduled past the term it bills.\nA concurrent write on the same quote is reported as a `422` rather than retried, so a duplicated call can fail while the first one is still in flight.\nThis is a premium feature.",
      operationId: 'markOrderFormAsSigned',
      responses: {
        '200': {
          description: 'Order form marked as signed',
          content: { 'application/json': { schema: resolver(OrderFormSchema) } },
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
    validator('json', OrderFormMarkAsSignedInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/order_forms/:lago_id/void',
    describeRoute({
      tags: ['order_forms'],
      summary: 'Void an order form',
      description:
        'This endpoint voids an order form, with the `manual` reason, and cascades to the quote version it was generated from, which is voided with the `cascade_of_voided` reason.\nOnly a `generated` order form can be voided, so a `422` is returned once the order form has been signed, has expired or has already been voided.\nA concurrent write on the same quote is reported as a `422` rather than retried, so a duplicated call can fail while the first one is still in flight.\nThis is a premium feature.',
      operationId: 'voidOrderForm',
      responses: {
        '200': {
          description: 'Order form voided',
          content: { 'application/json': { schema: resolver(OrderFormSchema) } },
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
    (c) => { throw new Error('Not implemented') },
  )
