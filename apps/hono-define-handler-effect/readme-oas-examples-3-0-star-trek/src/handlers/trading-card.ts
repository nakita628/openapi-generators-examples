import { Hono } from 'hono'
import {
  getTradingCardHandler,
  getTradingCardSearchHandler,
  postTradingCardSearchHandler,
} from '../routes'

export const tradingCardHandler = new Hono()
  .get(
    '/tradingCard',
    getTradingCardHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tradingCard/search',
    getTradingCardSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tradingCard/search',
    postTradingCardSearchHandler(async (c, { query, form }) => { throw new Error('Not implemented') }),
  )
