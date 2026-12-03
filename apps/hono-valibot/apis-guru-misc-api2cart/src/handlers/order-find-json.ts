import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const orderFindJsonHandler = new Hono().get(
  '/order.find.json',
  sValidator(
    'query',
    v.object({
      customer_id: v.optional(v.string()),
      customer_email: v.optional(v.string()),
      order_status: v.optional(v.string()),
      start: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          '0',
        ),
        v.metadata({ default: 0 }),
      ),
      count: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          '10',
        ),
        v.metadata({ default: 10 }),
      ),
      params: v.optional(v.string(), 'order_id,customer,totals,address,items,bundles,status'),
      exclude: v.optional(v.string()),
      created_to: v.optional(v.string()),
      created_from: v.optional(v.string()),
      modified_to: v.optional(v.string()),
      modified_from: v.optional(v.string()),
      financial_status: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
