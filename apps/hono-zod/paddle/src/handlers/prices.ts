import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  StatusQuerySchema,
  DurationIntervalSchema,
  PriceCreateSchema,
  PriceListIncludeEnumSchema,
  CatalogTypeQueryEnumSchema,
  PriceIncludeEnumSchema,
  PriceUpdateSchema,
} from '../components'

export const pricesHandler = new Hono()
  .get(
    '/prices',
    sValidator(
      'query',
      z.object({
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        after: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .default(50)
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(PriceListIncludeEnumSchema),
          )
          .exactOptional(),
        order_by: z.string().default('id[DESC]').exactOptional(),
        product_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StatusQuerySchema),
          )
          .default(['active'])
          .exactOptional(),
        recurring: z.stringbool().exactOptional(),
        'billing_cycle.interval': DurationIntervalSchema.exactOptional(),
        'billing_cycle.frequency': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        type: CatalogTypeQueryEnumSchema.exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'skip-count': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/prices', sValidator('json', PriceCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/prices/:price_id',
    sValidator('param', z.object({ price_id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(PriceIncludeEnumSchema),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/prices/:price_id',
    sValidator('param', z.object({ price_id: z.string() })),
    sValidator('json', PriceUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
