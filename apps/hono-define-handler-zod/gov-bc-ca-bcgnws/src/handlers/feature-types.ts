import { Hono } from 'hono'
import { getFeatureTypesHandler } from '../routes'

export const featureTypesHandler = new Hono().get(
  '/featureTypes',
  getFeatureTypesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
