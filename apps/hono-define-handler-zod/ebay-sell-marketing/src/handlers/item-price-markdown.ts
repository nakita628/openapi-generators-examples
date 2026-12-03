import { Hono } from 'hono'
import {
  postItemPriceMarkdownHandler,
  getItemPriceMarkdownPromotionIdHandler,
  putItemPriceMarkdownPromotionIdHandler,
  deleteItemPriceMarkdownPromotionIdHandler,
} from '../routes'

export const itemPriceMarkdownHandler = new Hono()
  .post(
    '/item_price_markdown',
    postItemPriceMarkdownHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/item_price_markdown/:promotion_id',
    getItemPriceMarkdownPromotionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/item_price_markdown/:promotion_id',
    putItemPriceMarkdownPromotionIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/item_price_markdown/:promotion_id',
    deleteItemPriceMarkdownPromotionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
