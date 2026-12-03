import { Hono } from 'hono'
import { getCategoryInfoJsonHandler } from '../routes'

export const categoryInfoJsonHandler = new Hono().get(
  '/category.info.json',
  getCategoryInfoJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
