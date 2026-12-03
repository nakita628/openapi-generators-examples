import { Hono } from 'hono'
import { postCouponsHandler } from '../routes'

export const couponsHandler = new Hono().post(
  '/coupons',
  postCouponsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
