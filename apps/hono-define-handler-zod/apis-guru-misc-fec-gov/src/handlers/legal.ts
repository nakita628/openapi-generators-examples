import { Hono } from 'hono'
import { getLegalSearchIndexHandler } from '../routes'

export const legalHandler = new Hono().get(
  '/legal/search/',
  getLegalSearchIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
