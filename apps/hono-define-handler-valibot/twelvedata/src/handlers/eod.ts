import { Hono } from 'hono'
import { getEodHandler } from '../routes'

export const eodHandler = new Hono().get(
  '/eod',
  getEodHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
