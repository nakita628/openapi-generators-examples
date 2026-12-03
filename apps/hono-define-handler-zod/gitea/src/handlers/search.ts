import { Hono } from 'hono'
import { getSearchCodeHandler } from '../routes'

export const searchHandler = new Hono().get(
  '/search/code',
  getSearchCodeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
