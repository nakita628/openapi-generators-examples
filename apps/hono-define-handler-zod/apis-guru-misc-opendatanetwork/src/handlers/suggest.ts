import { Hono } from 'hono'
import { getSuggestV1TypeHandler } from '../routes'

export const suggestHandler = new Hono().get(
  '/suggest/v1/:type',
  getSuggestV1TypeHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
)
