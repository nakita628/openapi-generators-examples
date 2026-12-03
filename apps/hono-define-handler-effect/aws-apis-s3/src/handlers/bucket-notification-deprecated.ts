import { Hono } from 'hono'
import {
  getBucketNotificationDeprecatedHandler,
  putBucketNotificationDeprecatedHandler,
} from '../routes'

export const bucketNotificationDeprecatedHandler = new Hono()
  .get(
    '/:Bucket#notification&deprecated!',
    getBucketNotificationDeprecatedHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:Bucket#notification&deprecated!',
    putBucketNotificationDeprecatedHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
