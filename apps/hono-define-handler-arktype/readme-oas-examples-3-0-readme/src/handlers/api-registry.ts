import { Hono } from 'hono'
import { getApiRegistryUuidHandler } from '../routes'

export const apiRegistryHandler = new Hono().get(
  '/api-registry/:uuid',
  getApiRegistryUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
