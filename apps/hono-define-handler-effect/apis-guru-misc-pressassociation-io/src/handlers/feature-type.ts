import { Hono } from 'hono'
import { getFeatureTypeHandler } from '../routes'

export const featureTypeHandler = new Hono().get(
  '/feature-type',
  getFeatureTypeHandler(async (c) => { throw new Error('Not implemented') }),
)
