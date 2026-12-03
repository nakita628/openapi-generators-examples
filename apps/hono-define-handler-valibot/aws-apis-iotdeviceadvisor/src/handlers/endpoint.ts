import { Hono } from 'hono'
import { getEndpointHandler } from '../routes'

export const endpointHandler = new Hono().get(
  '/endpoint',
  getEndpointHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
