import { Hono } from 'hono'
import { getBucketLoggingHandler, putBucketLoggingHandler } from '../routes'

export const bucketLoggingHandler = new Hono()
  .get(
    '/:Bucket#logging',
    getBucketLoggingHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:Bucket#logging',
    putBucketLoggingHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
