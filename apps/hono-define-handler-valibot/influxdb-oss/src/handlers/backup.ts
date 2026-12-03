import { Hono } from 'hono'
import {
  getBackupKvHandler,
  getBackupMetadataHandler,
  getBackupShardsShardIDHandler,
} from '../routes'

export const backupHandler = new Hono()
  .get(
    '/backup/kv',
    getBackupKvHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/backup/metadata',
    getBackupMetadataHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/backup/shards/:shardID',
    getBackupShardsShardIDHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
