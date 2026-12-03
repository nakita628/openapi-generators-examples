import { Hono } from 'hono'
import { getParsedMatchesHandler } from '../routes'

export const parsedMatchesHandler = new Hono().get(
  '/parsedMatches',
  getParsedMatchesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
