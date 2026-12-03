import { Hono } from 'hono'
import { getEndpointsHandler } from '../routes'

export const endpointsHandler = new Hono().get(
  '/endpoints',
  getEndpointsHandler(async (c) => { throw new Error('Not implemented') }),
)
