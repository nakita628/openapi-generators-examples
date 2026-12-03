import { Hono } from 'hono'
import {
  getBucketMetricsIdHandler,
  putBucketMetricsIdHandler,
  deleteBucketMetricsIdHandler,
} from '../routes'

export const bucketMetricsIdHandler = new Hono()
  .get(
    '/:Bucket#metrics&id',
    getBucketMetricsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:Bucket#metrics&id',
    putBucketMetricsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:Bucket#metrics&id',
    deleteBucketMetricsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
