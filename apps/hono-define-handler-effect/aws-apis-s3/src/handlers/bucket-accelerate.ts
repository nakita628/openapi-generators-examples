import { Hono } from 'hono'
import { getBucketAccelerateHandler, putBucketAccelerateHandler } from '../routes'

export const bucketAccelerateHandler = new Hono()
  .get(
    '/:Bucket#accelerate',
    getBucketAccelerateHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:Bucket#accelerate',
    putBucketAccelerateHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
