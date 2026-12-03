import { Hono } from 'hono'
import {
  getCouponsHandler,
  postCouponsHandler,
  getCouponsCodeHandler,
  putCouponsCodeHandler,
  deleteCouponsCodeHandler,
} from '../routes'

export const couponsHandler = new Hono()
  .get(
    '/coupons',
    getCouponsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/coupons',
    postCouponsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/coupons/:code',
    getCouponsCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/coupons/:code',
    putCouponsCodeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/coupons/:code',
    deleteCouponsCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
