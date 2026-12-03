import { Hono } from 'hono'
import { getShippingProvidersHandler, getShippingRegionsHandler } from '../routes'

export const shippingHandler = new Hono()
  .get(
    '/shipping/providers',
    getShippingProvidersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shipping/regions',
    getShippingRegionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
