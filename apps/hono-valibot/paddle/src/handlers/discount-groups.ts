import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DiscountGroupCreateSchema, DiscountGroupUpdateSchema } from '../components'

export const discountGroupsHandler = new Hono()
  .get(
    '/discount-groups',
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
        per_page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(200),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        order_by: v.optional(v.string(), 'id[DESC]'),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'skip-count': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/discount-groups', sValidator('json', DiscountGroupCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/discount-groups/:discount_group_id',
    sValidator(
      'param',
      v.object({ discount_group_id: v.pipe(v.string(), v.regex(/^dsg_[a-z\d]{26}$/)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/discount-groups/:discount_group_id',
    sValidator(
      'param',
      v.object({ discount_group_id: v.pipe(v.string(), v.regex(/^dsg_[a-z\d]{26}$/)) }),
    ),
    sValidator('json', DiscountGroupUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
