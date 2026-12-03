import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { CartCouponAddSchema } from '../components'

export const cartCouponAddJsonHandler = new Hono().post(
  '/cart.coupon.add.json',
  sValidator('json', CartCouponAddSchema),
  (c) => { throw new Error('Not implemented') },
)
