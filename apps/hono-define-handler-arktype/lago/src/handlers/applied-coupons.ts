import { Hono } from 'hono'
import { getAppliedCouponsHandler, postAppliedCouponsHandler } from '../routes'

export const appliedCouponsHandler = new Hono()
  .get(
    '/applied_coupons',
    getAppliedCouponsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/applied_coupons',
    postAppliedCouponsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
