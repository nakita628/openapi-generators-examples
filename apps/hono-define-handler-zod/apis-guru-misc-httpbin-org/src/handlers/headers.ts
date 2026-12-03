import { Hono } from 'hono'
import { getHeadersHandler } from '../routes'

export const headersHandler = new Hono().get(
  '/headers',
  getHeadersHandler(async (c) => { throw new Error('Not implemented') }),
)
