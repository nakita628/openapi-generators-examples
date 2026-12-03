import { Hono } from 'hono'
import { getNetworkFeaturesHandler, getNetworkFeaturesIdHandler } from '../routes'

export const networkFeaturesHandler = new Hono()
  .get(
    '/network-features',
    getNetworkFeaturesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/network-features/:id',
    getNetworkFeaturesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
