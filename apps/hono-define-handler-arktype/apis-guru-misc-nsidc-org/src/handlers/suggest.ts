import { Hono } from 'hono'
import { getSuggestHandler } from '../routes'

export const suggestHandler = new Hono().get(
  '/suggest',
  getSuggestHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
