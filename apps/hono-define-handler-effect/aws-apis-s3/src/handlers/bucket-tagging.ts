import { Hono } from 'hono'
import {
  getBucketTaggingHandler,
  putBucketTaggingHandler,
  deleteBucketTaggingHandler,
} from '../routes'

export const bucketTaggingHandler = new Hono()
  .get(
    '/:Bucket#tagging',
    getBucketTaggingHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:Bucket#tagging',
    putBucketTaggingHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:Bucket#tagging',
    deleteBucketTaggingHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
