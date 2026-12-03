import { Hono } from 'hono'
import { getFeatureClassesHandler } from '../routes'

export const featureClassesHandler = new Hono().get(
  '/featureClasses',
  getFeatureClassesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
