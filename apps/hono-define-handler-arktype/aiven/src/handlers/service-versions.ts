import { Hono } from 'hono'
import { getServiceVersionsHandler } from '../routes'

export const serviceVersionsHandler = new Hono().get(
  '/service_versions',
  getServiceVersionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
