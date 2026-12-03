import { Hono } from 'hono'
import { getTrangeHandler } from '../routes'

export const trangeHandler = new Hono().get(
  '/trange',
  getTrangeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
