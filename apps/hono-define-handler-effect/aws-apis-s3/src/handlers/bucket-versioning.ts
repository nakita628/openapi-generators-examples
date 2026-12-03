import { Hono } from 'hono'
import { getBucketVersioningHandler, putBucketVersioningHandler } from '../routes'

export const bucketVersioningHandler = new Hono()
  .get(
    '/:Bucket#versioning',
    getBucketVersioningHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:Bucket#versioning',
    putBucketVersioningHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
