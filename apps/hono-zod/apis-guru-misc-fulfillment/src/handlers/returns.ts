import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const returnsHandler = new Hono()
  .get(
    '/returns',
    sValidator(
      'query',
      z.object({
        fromDate: z.string(),
        toDate: z.string(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(80)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/returns',
    sValidator(
      'json',
      z.object({
        items: z.array(
          z.object({
            quantityExpected: z
              .int()
              .min(1)
              .meta({ examples: [1] }),
            sku: z.string(),
          }),
        ),
        merchantOrderId: z.string().exactOptional(),
        recipient: z.lazy(
          () => Paths1ordersPostRequestBodyContentApplication1jsonSchemaPropertiesRecipient,
        ),
        rmaNumber: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
