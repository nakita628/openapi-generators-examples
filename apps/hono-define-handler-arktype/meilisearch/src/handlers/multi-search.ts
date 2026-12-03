import { Hono } from 'hono'
import { postMultiSearchHandler } from '../routes'

export const multiSearchHandler = new Hono().post(
  '/multi-search',
  postMultiSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
