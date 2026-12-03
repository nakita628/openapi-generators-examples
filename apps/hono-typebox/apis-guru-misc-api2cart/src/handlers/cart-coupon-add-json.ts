import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { CartCouponAddSchema } from '../components'

export const cartCouponAddJsonHandler = new Hono().post(
  '/cart.coupon.add.json',
  tbValidator('json', CartCouponAddSchema),
  (c) => { throw new Error('Not implemented') },
)
