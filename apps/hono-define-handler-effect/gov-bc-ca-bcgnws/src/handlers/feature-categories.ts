import { Hono } from 'hono'
import { getFeatureCategoriesHandler } from '../routes'

export const featureCategoriesHandler = new Hono().get(
  '/featureCategories',
  getFeatureCategoriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
