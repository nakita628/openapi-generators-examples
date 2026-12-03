import { Hono } from 'hono'
import { getExchangeReasonsHandler } from '../routes'

export const exchangeReasonsHandler = new Hono().get(
  '/exchange-reasons',
  getExchangeReasonsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
