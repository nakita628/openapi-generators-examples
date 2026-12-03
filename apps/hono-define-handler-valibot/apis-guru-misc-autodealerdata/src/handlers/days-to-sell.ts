import { Hono } from 'hono'
import { getDaysToSellHandler } from '../routes'

export const daysToSellHandler = new Hono().get(
  '/daysToSell',
  getDaysToSellHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
