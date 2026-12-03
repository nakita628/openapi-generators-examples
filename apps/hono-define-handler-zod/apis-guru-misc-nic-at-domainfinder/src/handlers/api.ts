import { Hono } from 'hono'
import { getApiV1SuggestHandler } from '../routes'

export const apiHandler = new Hono().get(
  '/api/v1/suggest',
  getApiV1SuggestHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
