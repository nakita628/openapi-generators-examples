import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DiscountGroupCreateSchema, DiscountGroupUpdateSchema } from '../components'

export const discountGroupsHandler = new Hono()
  .get(
    '/discount-groups',
    sValidator(
      'query',
      type({
        'id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'after?': 'string',
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'order_by?': 'string',
      }),
    ),
    sValidator('header', type({ 'skip-count?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/discount-groups', sValidator('json', DiscountGroupCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/discount-groups/:discount_group_id',
    sValidator('param', type({ discount_group_id: type('string').and(/^dsg_[a-z\d]{26}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/discount-groups/:discount_group_id',
    sValidator('param', type({ discount_group_id: type('string').and(/^dsg_[a-z\d]{26}$/) })),
    sValidator('json', DiscountGroupUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
