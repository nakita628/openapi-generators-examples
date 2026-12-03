import { Hono } from 'hono'
import {
  getTradingCardSetHandler,
  getTradingCardSetSearchHandler,
  postTradingCardSetSearchHandler,
} from '../routes'

export const tradingCardSetHandler = new Hono()
  .get(
    '/tradingCardSet',
    getTradingCardSetHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tradingCardSet/search',
    getTradingCardSetSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tradingCardSet/search',
    postTradingCardSetSearchHandler(async (c, { query, form }) => { throw new Error('Not implemented') }),
  )
