import { Hono } from 'hono'
import {
  postItemPromotionHandler,
  getItemPromotionPromotionIdHandler,
  putItemPromotionPromotionIdHandler,
  deleteItemPromotionPromotionIdHandler,
} from '../routes'

export const itemPromotionHandler = new Hono()
  .post(
    '/item_promotion',
    postItemPromotionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/item_promotion/:promotion_id',
    getItemPromotionPromotionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/item_promotion/:promotion_id',
    putItemPromotionPromotionIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/item_promotion/:promotion_id',
    deleteItemPromotionPromotionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
