import { Hono } from 'hono'
import { getBucketAnalyticsHandler } from '../routes'

export const bucketAnalyticsHandler = new Hono().get(
  '/:Bucket#analytics',
  getBucketAnalyticsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
)
