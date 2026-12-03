import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CartCouponAddSchema } from '../components'

export const cartCouponAddJsonHandler = new Hono().post(
  '/cart.coupon.add.json',
  sValidator('json', Schema.toStandardSchemaV1(CartCouponAddSchema)),
  (c) => { throw new Error('Not implemented') },
)
