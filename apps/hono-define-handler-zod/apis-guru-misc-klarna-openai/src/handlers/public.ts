import { Hono } from 'hono'
import { getPublicOpenaiV0ProductsHandler } from '../routes'

export const publicHandler = new Hono().get(
  '/public/openai/v0/products',
  getPublicOpenaiV0ProductsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
