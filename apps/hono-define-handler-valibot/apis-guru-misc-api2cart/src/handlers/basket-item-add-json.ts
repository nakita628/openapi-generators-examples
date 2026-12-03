import { Hono } from 'hono'
import { postBasketItemAddJsonHandler } from '../routes'

export const basketItemAddJsonHandler = new Hono().post(
  '/basket.item.add.json',
  postBasketItemAddJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
