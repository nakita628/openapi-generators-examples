import { Hono } from 'hono'
import { getDeletionsHandler } from '../routes'

export const deletionsHandler = new Hono().get(
  '/deletions',
  getDeletionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
