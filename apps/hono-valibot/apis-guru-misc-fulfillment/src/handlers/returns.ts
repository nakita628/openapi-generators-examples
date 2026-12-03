import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const returnsHandler = new Hono()
  .get(
    '/returns',
    sValidator(
      'query',
      v.object({
        fromDate: v.string(),
        toDate: v.string(),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '80',
          ),
          v.metadata({ default: 80 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/returns',
    sValidator(
      'json',
      v.object({
        items: v.array(
          v.object({
            quantityExpected: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(1)),
              v.metadata({ examples: [1] }),
            ),
            sku: v.string(),
          }),
        ),
        merchantOrderId: v.optional(v.string()),
        recipient: v.lazy(
          () => Paths1ordersPostRequestBodyContentApplication1jsonSchemaPropertiesRecipient,
        ),
        rmaNumber: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
