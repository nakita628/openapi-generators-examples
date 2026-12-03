import { Hono } from 'hono'
import { getFeaturesFeatureIdHandler } from '../routes'

export const featuresHandler = new Hono().get(
  '/features/:featureId',
  getFeaturesFeatureIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
