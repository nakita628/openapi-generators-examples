import { Hono } from 'hono'
import { getEmaHandler } from '../routes'

export const emaHandler = new Hono().get(
  '/ema',
  getEmaHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
