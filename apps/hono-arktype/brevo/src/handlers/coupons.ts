import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const couponsHandler = new Hono().post(
  '/coupons',
  sValidator(
    'json',
    type({
      collectionId: type('string.uuid.v4').describe(
        'The id of the coupon collection for which the coupons will be created',
      ),
      coupons: type(type(type('string').describe('Name of the coupon')).array())
        .and(type('1 <= unknown[] <= 10000'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
