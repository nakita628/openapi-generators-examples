import { Hono } from 'hono'
import {
  getBucketReplicationHandler,
  putBucketReplicationHandler,
  deleteBucketReplicationHandler,
} from '../routes'

export const bucketReplicationHandler = new Hono()
  .get(
    '/:Bucket#replication',
    getBucketReplicationHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:Bucket#replication',
    putBucketReplicationHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:Bucket#replication',
    deleteBucketReplicationHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
