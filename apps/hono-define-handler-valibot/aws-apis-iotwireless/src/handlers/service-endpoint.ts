import { Hono } from 'hono'
import { getServiceEndpointHandler } from '../routes'

export const serviceEndpointHandler = new Hono().get(
  '/service-endpoint',
  getServiceEndpointHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
