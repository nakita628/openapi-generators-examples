import { Hono } from 'hono'
import { getCreditHandler } from '../routes'

export const creditHandler = new Hono().get(
  '/credit',
  getCreditHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
