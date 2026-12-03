import { Hono } from 'hono'
import { getMatchesMatchIdHandler } from '../routes'

export const matchesHandler = new Hono().get(
  '/matches/:match_id',
  getMatchesMatchIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
