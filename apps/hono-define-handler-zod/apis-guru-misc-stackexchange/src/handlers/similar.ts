import { Hono } from 'hono'
import { getSimilarHandler } from '../routes'

export const similarHandler = new Hono().get(
  '/similar',
  getSimilarHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
