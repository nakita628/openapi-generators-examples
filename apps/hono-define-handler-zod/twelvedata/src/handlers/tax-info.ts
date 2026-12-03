import { Hono } from 'hono'
import { getTaxInfoHandler } from '../routes'

export const taxInfoHandler = new Hono().get(
  '/tax_info',
  getTaxInfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
