import { Hono } from 'hono'
import { getProgrammesHandler } from '../routes'

export const programmesHandler = new Hono().get(
  '/programmes',
  getProgrammesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
