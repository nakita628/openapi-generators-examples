import { Hono } from 'hono'
import {
  getBucketPublicAccessBlockHandler,
  putBucketPublicAccessBlockHandler,
  deleteBucketPublicAccessBlockHandler,
} from '../routes'

export const bucketPublicAccessBlockHandler = new Hono()
  .get(
    '/:Bucket#publicAccessBlock',
    getBucketPublicAccessBlockHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:Bucket#publicAccessBlock',
    putBucketPublicAccessBlockHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:Bucket#publicAccessBlock',
    deleteBucketPublicAccessBlockHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
