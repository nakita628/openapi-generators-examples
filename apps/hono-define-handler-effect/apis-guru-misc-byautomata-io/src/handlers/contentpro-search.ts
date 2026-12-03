import { Hono } from 'hono'
import { getContentproSearchHandler } from '../routes'

export const contentproSearchHandler = new Hono().get(
  '/contentpro-search',
  getContentproSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
