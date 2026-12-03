import { Hono } from 'hono'
import {
  postRestoreKvHandler,
  postRestoreSqlHandler,
  postRestoreBucketBucketIDHandler,
  postRestoreBucketMetadataHandler,
  postRestoreShardsShardIDHandler,
} from '../routes'

export const restoreHandler = new Hono()
  .post(
    '/restore/kv',
    postRestoreKvHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/restore/sql',
    postRestoreSqlHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/restore/bucket/:bucketID',
    postRestoreBucketBucketIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/restore/bucketMetadata',
    postRestoreBucketMetadataHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/restore/shards/:shardID',
    postRestoreShardsShardIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
