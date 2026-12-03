import { Hono } from 'hono'
import { getMoneyMarketFundsListHandler, getMoneyMarketFundsWorldHandler } from '../routes'

export const moneyMarketFundsHandler = new Hono()
  .get(
    '/money_market_funds/list',
    getMoneyMarketFundsListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/money_market_funds/world',
    getMoneyMarketFundsWorldHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
