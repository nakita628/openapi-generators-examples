import { Hono } from 'hono'
import {
  getCouponCollectionsHandler,
  postCouponCollectionsHandler,
  getCouponCollectionsIdHandler,
  patchCouponCollectionsIdHandler,
} from '../routes'

export const couponCollectionsHandler = new Hono()
  .get(
    '/couponCollections',
    getCouponCollectionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/couponCollections',
    postCouponCollectionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/couponCollections/:id',
    getCouponCollectionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/couponCollections/:id',
    patchCouponCollectionsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
