import { Hono } from 'hono'
import { getProvidersJsonHandler } from '../routes'

export const providersJsonHandler = new Hono().get(
  '/providers.json',
  getProvidersJsonHandler(async (c) => { throw new Error('Not implemented') }),
)
