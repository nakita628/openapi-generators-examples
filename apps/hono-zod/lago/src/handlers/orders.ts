import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { OrderExecuteInputSchema } from '../components'

export const ordersHandler = new Hono()
  .get(
    '/orders',
    sValidator(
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
    sValidator(
      'param',
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/:lago_id/execute',
    sValidator(
      'param',
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    ),
    sValidator('json', OrderExecuteInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
