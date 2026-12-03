import { Hono } from 'hono'
import {
  getBucketLifecycleHandler,
  putBucketLifecycleHandler,
  deleteBucketLifecycleHandler,
} from '../routes'

export const bucketLifecycleHandler = new Hono()
  .get(
    '/:Bucket#lifecycle',
    getBucketLifecycleHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:Bucket#lifecycle',
    putBucketLifecycleHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:Bucket#lifecycle',
    deleteBucketLifecycleHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
