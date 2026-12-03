import { Hono } from 'hono'
import { getOpenSearchHandler } from '../routes'

export const openSearchHandler = new Hono().get(
  '/OpenSearch',
  getOpenSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
