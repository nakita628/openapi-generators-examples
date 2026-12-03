import { Hono } from 'hono'
import { getFindMatchesHandler } from '../routes'

export const findMatchesHandler = new Hono().get(
  '/findMatches',
  getFindMatchesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
