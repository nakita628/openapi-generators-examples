import { Hono } from 'hono'
import {
  getBucketWebsiteHandler,
  putBucketWebsiteHandler,
  deleteBucketWebsiteHandler,
} from '../routes'

export const bucketWebsiteHandler = new Hono()
  .get(
    '/:Bucket#website',
    getBucketWebsiteHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:Bucket#website',
    putBucketWebsiteHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:Bucket#website',
    deleteBucketWebsiteHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
