import { Hono } from 'hono'
import { getProviderHandler } from '../routes'

export const providerHandler = new Hono().get(
  '/provider',
  getProviderHandler(async (c) => { throw new Error('Not implemented') }),
)
