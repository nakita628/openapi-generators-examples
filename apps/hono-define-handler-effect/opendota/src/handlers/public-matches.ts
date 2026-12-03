import { Hono } from 'hono'
import { getPublicMatchesHandler } from '../routes'

export const publicMatchesHandler = new Hono().get(
  '/publicMatches',
  getPublicMatchesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
