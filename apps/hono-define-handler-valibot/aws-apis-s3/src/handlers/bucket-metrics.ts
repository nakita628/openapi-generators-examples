import { Hono } from 'hono'
import { getBucketMetricsHandler } from '../routes'

export const bucketMetricsHandler = new Hono().get(
  '/:Bucket#metrics',
  getBucketMetricsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
)
