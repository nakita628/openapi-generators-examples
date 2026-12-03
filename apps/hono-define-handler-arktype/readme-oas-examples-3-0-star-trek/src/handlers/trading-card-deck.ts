import { Hono } from 'hono'
import {
  getTradingCardDeckHandler,
  getTradingCardDeckSearchHandler,
  postTradingCardDeckSearchHandler,
} from '../routes'

export const tradingCardDeckHandler = new Hono()
  .get(
    '/tradingCardDeck',
    getTradingCardDeckHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tradingCardDeck/search',
    getTradingCardDeckSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tradingCardDeck/search',
    postTradingCardDeckSearchHandler(async (c, { query, form }) => { throw new Error('Not implemented') }),
  )
