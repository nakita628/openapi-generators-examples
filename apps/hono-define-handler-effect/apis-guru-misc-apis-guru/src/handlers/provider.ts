import { Hono } from 'hono'
import { getProviderServicesJsonHandler } from '../routes'

export const providerHandler = new Hono().get(
  '/:provider/services.json',
  getProviderServicesJsonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
