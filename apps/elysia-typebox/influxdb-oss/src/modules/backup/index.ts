import { Elysia, t } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { BackupModel } from './model'

export const backup = new Elysia()
  .model({ Error: ErrorSchema })
  .get('/backup/kv', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: BackupModel.GetBackupKVHeaders,
    response: { 200: t.Void(), default: 'Error' },
    detail: {
      tags: ['Backup'],
      summary:
        "Download snapshot of metadata stored in the server's embedded KV store. Don't use with InfluxDB versions greater than InfluxDB 2.1.x.",
      description:
        "Retrieves a snapshot of metadata stored in the server's embedded KV store.\nInfluxDB versions greater than 2.1.x don't include metadata stored in embedded SQL;\navoid using this endpoint with versions greater than 2.1.x.\n",
      operationId: 'GetBackupKV',
    },
  })
  .get('/backup/metadata', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: BackupModel.GetBackupMetadataHeaders,
    response: { 200: t.Void(), default: 'Error' },
    detail: {
      tags: ['Backup'],
      summary: 'Download snapshot of all metadata in the server',
      operationId: 'GetBackupMetadata',
    },
  })
  .get('/backup/shards/:shardID', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: BackupModel.GetBackupShardIdParams,
    query: BackupModel.GetBackupShardIdQuery,
    headers: BackupModel.GetBackupShardIdHeaders,
    response: { 200: t.Void(), 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Backup'],
      summary: 'Download snapshot of all TSM data in a shard',
      operationId: 'GetBackupShardId',
    },
  })
