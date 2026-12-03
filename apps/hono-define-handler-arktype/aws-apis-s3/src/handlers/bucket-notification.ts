import { Hono } from 'hono'
import { getBucketNotificationHandler, putBucketNotificationHandler } from '../routes'

export const bucketNotificationHandler = new Hono()
  .get(
    '/:Bucket#notification',
    getBucketNotificationHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:Bucket#notification',
    putBucketNotificationHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
