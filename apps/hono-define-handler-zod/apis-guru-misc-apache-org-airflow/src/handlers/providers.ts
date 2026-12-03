import { Hono } from 'hono'
import { getProvidersHandler } from '../routes'

export const providersHandler = new Hono().get(
  '/providers',
  getProvidersHandler(async (c) => { throw new Error('Not implemented') }),
)
