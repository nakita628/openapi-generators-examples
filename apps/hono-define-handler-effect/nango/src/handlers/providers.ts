import { Hono } from 'hono'
import {
  getProvidersHandler,
  getProvidersProviderHandler,
  getProvidersProviderTemplatesHandler,
} from '../routes'

export const providersHandler = new Hono()
  .get(
    '/providers',
    getProvidersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/:provider',
    getProvidersProviderHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/:provider/templates',
    getProvidersProviderTemplatesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
