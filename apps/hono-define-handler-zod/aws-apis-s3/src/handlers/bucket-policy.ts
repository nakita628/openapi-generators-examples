import { Hono } from 'hono'
import {
  getBucketPolicyHandler,
  putBucketPolicyHandler,
  deleteBucketPolicyHandler,
} from '../routes'

export const bucketPolicyHandler = new Hono()
  .get(
    '/:Bucket#policy',
    getBucketPolicyHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:Bucket#policy',
    putBucketPolicyHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:Bucket#policy',
    deleteBucketPolicyHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
