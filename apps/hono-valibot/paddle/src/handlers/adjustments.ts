import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  AdjustmentActionQuerySchema,
  AdjustmentStatusQuerySchema,
  AdjustmentCreateSchema,
  DispositionSchema,
} from '../components'

export const adjustmentsHandler = new Hono()
  .get(
    '/adjustments',
    sValidator(
      'query',
      v.object({
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        after: v.optional(v.string()),
        action: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(AdjustmentActionQuerySchema),
          ),
        ),
        customer_id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        order_by: v.optional(v.string(), 'id[DESC]'),
        per_page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 50 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(50),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        status: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(AdjustmentStatusQuerySchema),
          ),
        ),
        subscription_id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        transaction_id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'skip-count': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/adjustments', sValidator('json', AdjustmentCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/adjustments/:adjustment_id/credit-note',
    sValidator('param', v.object({ adjustment_id: v.string() })),
    sValidator('query', v.object({ disposition: v.optional(DispositionSchema, 'attachment') })),
    (c) => { throw new Error('Not implemented') },
  )
