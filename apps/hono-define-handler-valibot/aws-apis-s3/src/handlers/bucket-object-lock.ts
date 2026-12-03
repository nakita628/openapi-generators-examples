import { Hono } from 'hono'
import { getBucketObjectLockHandler, putBucketObjectLockHandler } from '../routes'

export const bucketObjectLockHandler = new Hono()
  .get(
    '/:Bucket#object-lock',
    getBucketObjectLockHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:Bucket#object-lock',
    putBucketObjectLockHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
