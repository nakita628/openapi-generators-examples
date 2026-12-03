import { Hono } from 'hono'
import { getProMatchesHandler } from '../routes'

export const proMatchesHandler = new Hono().get(
  '/proMatches',
  getProMatchesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
