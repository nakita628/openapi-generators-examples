import { Hono } from 'hono'
import { getBucketCorsHandler, putBucketCorsHandler, deleteBucketCorsHandler } from '../routes'

export const bucketCorsHandler = new Hono()
  .get(
    '/:Bucket#cors',
    getBucketCorsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:Bucket#cors',
    putBucketCorsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:Bucket#cors',
    deleteBucketCorsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
