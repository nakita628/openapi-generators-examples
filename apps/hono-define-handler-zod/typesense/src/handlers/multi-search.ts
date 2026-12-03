import { Hono } from 'hono'
import { postMultiSearchHandler } from '../routes'

export const multiSearchHandler = new Hono().post(
  '/multi_search',
  postMultiSearchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
)
