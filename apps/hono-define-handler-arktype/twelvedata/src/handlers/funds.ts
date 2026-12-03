import { Hono } from 'hono'
import { getFundsHandler } from '../routes'

export const fundsHandler = new Hono().get(
  '/funds',
  getFundsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
