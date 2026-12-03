import { Hono } from 'hono'
import {
  getBucketAnalyticsIdHandler,
  putBucketAnalyticsIdHandler,
  deleteBucketAnalyticsIdHandler,
} from '../routes'

export const bucketAnalyticsIdHandler = new Hono()
  .get(
    '/:Bucket#analytics&id',
    getBucketAnalyticsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:Bucket#analytics&id',
    putBucketAnalyticsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:Bucket#analytics&id',
    deleteBucketAnalyticsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
