import { Hono } from 'hono'
import { getWmaHandler } from '../routes'

export const wmaHandler = new Hono().get(
  '/wma',
  getWmaHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
