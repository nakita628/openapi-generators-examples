import { Hono } from 'hono'
import {
  getBucketOwnershipControlsHandler,
  putBucketOwnershipControlsHandler,
  deleteBucketOwnershipControlsHandler,
} from '../routes'

export const bucketOwnershipControlsHandler = new Hono()
  .get(
    '/:Bucket#ownershipControls',
    getBucketOwnershipControlsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:Bucket#ownershipControls',
    putBucketOwnershipControlsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:Bucket#ownershipControls',
    deleteBucketOwnershipControlsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
