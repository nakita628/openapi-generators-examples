import { Hono } from 'hono'
import { getBucketLifecycleDeprecatedHandler, putBucketLifecycleDeprecatedHandler } from '../routes'

export const bucketLifecycleDeprecatedHandler = new Hono()
  .get(
    '/:Bucket#lifecycle&deprecated!',
    getBucketLifecycleDeprecatedHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:Bucket#lifecycle&deprecated!',
    putBucketLifecycleDeprecatedHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
