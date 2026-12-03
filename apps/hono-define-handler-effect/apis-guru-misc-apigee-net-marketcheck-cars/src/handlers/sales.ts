import { Hono } from 'hono'
import { getSalesCarHandler } from '../routes'

export const salesHandler = new Hono().get(
  '/sales/car',
  getSalesCarHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
