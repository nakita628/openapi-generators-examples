import { Hono } from 'hono'
import {
  getProvidersHandler,
  getProvidersCountHandler,
  getProvidersProviderIdHandler,
} from '../routes'

export const providersHandler = new Hono()
  .get(
    '/providers',
    getProvidersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/count',
    getProvidersCountHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/:providerId',
    getProvidersProviderIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
