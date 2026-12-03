import { Hono } from 'hono'
import { getProviderJsonHandler } from '../routes'

export const providerJsonHandler = new Hono().get(
  '/:provider.json',
  getProviderJsonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
