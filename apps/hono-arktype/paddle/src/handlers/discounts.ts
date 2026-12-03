import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
        'include?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(DiscountIncludeEnumSchema).array(),
        ),
        'code?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'order_by?': 'string',
        'status?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(DiscountStatusQueryEnumSchema).array(),
        ),
        'mode?': DiscountModeQueryEnumSchema,
        'discount_group_id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator('header', type({ 'skip-count?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/discounts', sValidator('json', DiscountCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/discounts/:discount_id',
    sValidator('param', type({ discount_id: type('string').and(/^dsc_[a-z\d]{26}$/) })),
    sValidator(
      'query',
      type({
        'include?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(DiscountIncludeEnumSchema).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/discounts/:discount_id',
    sValidator('param', type({ discount_id: type('string').and(/^dsc_[a-z\d]{26}$/) })),
    sValidator('json', DiscountUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
