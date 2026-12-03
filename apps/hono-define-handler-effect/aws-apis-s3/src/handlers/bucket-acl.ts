import { Hono } from 'hono'
import { getBucketAclHandler, putBucketAclHandler } from '../routes'

export const bucketAclHandler = new Hono()
  .get(
    '/:Bucket#acl',
    getBucketAclHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:Bucket#acl',
    putBucketAclHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
