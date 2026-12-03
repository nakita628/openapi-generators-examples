import { Hono } from 'hono'
import { getLatestBaseCurrencyHandler } from '../routes'

export const latestHandler = new Hono().get(
  '/latest/:base_currency',
  getLatestBaseCurrencyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
