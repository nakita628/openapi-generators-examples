import { Hono } from 'hono'
import { getPromotionsHandler } from '../routes'

export const promotionsHandler = new Hono().get(
  '/promotions',
  getPromotionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
