import { Hono } from 'hono'
import { getLichessHandler } from '../routes'

export const lichessHandler = new Hono().get(
  '/lichess',
  getLichessHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
