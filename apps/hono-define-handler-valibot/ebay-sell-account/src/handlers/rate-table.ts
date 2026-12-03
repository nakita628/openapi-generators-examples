import { Hono } from 'hono'
import { getRateTableHandler } from '../routes'

export const rateTableHandler = new Hono().get(
  '/rate_table',
  getRateTableHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
