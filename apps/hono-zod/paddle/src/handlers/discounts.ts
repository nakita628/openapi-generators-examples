import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  DiscountCreateSchema,
  DiscountIncludeEnumSchema,
  DiscountStatusQueryEnumSchema,
  DiscountModeQueryEnumSchema,
  DiscountUpdateSchema,
} from '../components'

export const discountsHandler = new Hono()
  .get(
    '/discounts',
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
            z.array(DiscountIncludeEnumSchema),
          )
          .exactOptional(),
        code: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        order_by: z.string().default('id[DESC]').exactOptional(),
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(DiscountStatusQueryEnumSchema),
          )
          .default(['active'])
          .exactOptional(),
        mode: DiscountModeQueryEnumSchema.exactOptional(),
        discount_group_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'skip-count': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/discounts', sValidator('json', DiscountCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/discounts/:discount_id',
    sValidator('param', z.object({ discount_id: z.string().regex(/^dsc_[a-z\d]{26}$/) })),
    sValidator(
      'query',
      z.object({
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(DiscountIncludeEnumSchema),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/discounts/:discount_id',
    sValidator('param', z.object({ discount_id: z.string().regex(/^dsc_[a-z\d]{26}$/) })),
    sValidator('json', DiscountUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
