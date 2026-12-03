import { Hono } from 'hono'
import { getCityHandler } from '../routes'

export const cityHandler = new Hono().get(
  '/city',
  getCityHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
