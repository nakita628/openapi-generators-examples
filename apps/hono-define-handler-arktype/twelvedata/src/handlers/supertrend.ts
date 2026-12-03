import { Hono } from 'hono'
import { getSupertrendHandler } from '../routes'

export const supertrendHandler = new Hono().get(
  '/supertrend',
  getSupertrendHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
