import { Hono } from 'hono'
import { getZebraHandler } from '../routes'

export const zebraHandler = new Hono().get(
  '/zebra',
  getZebraHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
