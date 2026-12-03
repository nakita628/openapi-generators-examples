import { Hono } from 'hono'
import {
  getPromotionHandler,
  getPromotionPromotionIdGetListingSetHandler,
  postPromotionPromotionIdPauseHandler,
  postPromotionPromotionIdResumeHandler,
} from '../routes'

export const promotionHandler = new Hono()
  .get(
    '/promotion',
    getPromotionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/promotion/:promotion_id/get_listing_set',
    getPromotionPromotionIdGetListingSetHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/promotion/:promotion_id/pause',
    postPromotionPromotionIdPauseHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/promotion/:promotion_id/resume',
    postPromotionPromotionIdResumeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
