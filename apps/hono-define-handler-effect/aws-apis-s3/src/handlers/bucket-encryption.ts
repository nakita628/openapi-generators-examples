import { Hono } from 'hono'
import {
  getBucketEncryptionHandler,
  putBucketEncryptionHandler,
  deleteBucketEncryptionHandler,
} from '../routes'

export const bucketEncryptionHandler = new Hono()
  .get(
    '/:Bucket#encryption',
    getBucketEncryptionHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:Bucket#encryption',
    putBucketEncryptionHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:Bucket#encryption',
    deleteBucketEncryptionHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
