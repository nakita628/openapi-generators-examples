import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DiscountGroupCreateSchema, DiscountGroupUpdateSchema } from '../components'

export const discountGroupsHandler = new Hono()
  .get(
    '/discount-groups',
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
        order_by: z.string().default('id[DESC]').exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'skip-count': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/discount-groups', sValidator('json', DiscountGroupCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/discount-groups/:discount_group_id',
    sValidator('param', z.object({ discount_group_id: z.string().regex(/^dsg_[a-z\d]{26}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/discount-groups/:discount_group_id',
    sValidator('param', z.object({ discount_group_id: z.string().regex(/^dsg_[a-z\d]{26}$/) })),
    sValidator('json', DiscountGroupUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
