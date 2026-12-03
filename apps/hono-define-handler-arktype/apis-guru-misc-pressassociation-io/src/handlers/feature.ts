import { Hono } from 'hono'
import { getFeatureHandler, getFeatureFeatureIdHandler } from '../routes'

export const featureHandler = new Hono()
  .get(
    '/feature',
    getFeatureHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/feature/:featureId',
    getFeatureFeatureIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
