import { Hono } from 'hono'
import { getTaxClassInfoJsonHandler } from '../routes'

export const taxClassInfoJsonHandler = new Hono().get(
  '/tax.class.info.json',
  getTaxClassInfoJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
