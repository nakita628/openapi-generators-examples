import { Hono } from 'hono'
import {
  getCouponsHandler,
  postCouponsHandler,
  getCouponsIdHandler,
  putCouponsIdHandler,
  postCouponsIdExpirationHandler,
} from '../routes'

export const couponsHandler = new Hono()
  .get(
    '/coupons',
    getCouponsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/coupons',
    postCouponsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/coupons/:id',
    getCouponsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/coupons/:id',
    putCouponsIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/coupons/:id/expiration',
    postCouponsIdExpirationHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
