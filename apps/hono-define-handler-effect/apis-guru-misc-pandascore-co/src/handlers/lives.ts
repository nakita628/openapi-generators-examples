import { Hono } from 'hono'
import { getLivesHandler } from '../routes'

export const livesHandler = new Hono().get(
  '/lives',
  getLivesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
