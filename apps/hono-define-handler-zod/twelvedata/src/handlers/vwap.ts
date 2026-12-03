import { Hono } from 'hono'
import { getVwapHandler } from '../routes'

export const vwapHandler = new Hono().get(
  '/vwap',
  getVwapHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
