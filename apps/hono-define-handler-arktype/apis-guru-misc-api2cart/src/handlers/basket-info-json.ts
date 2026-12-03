import { Hono } from 'hono'
import { getBasketInfoJsonHandler } from '../routes'

export const basketInfoJsonHandler = new Hono().get(
  '/basket.info.json',
  getBasketInfoJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
