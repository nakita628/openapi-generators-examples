import { Elysia } from 'elysia'
import {
  ClientErrorSchema,
  FileBaseSchema,
  FileMiniSchema,
  FileVersionBaseSchema,
  FileVersionMiniSchema,
  FileVersionRetentionSchema,
  FileVersionRetentionsSchema,
  RetentionPolicyBaseSchema,
  RetentionPolicyMiniSchema,
} from '../../components/schemas'
import { FileVersionRetentionsModel } from './model'

export const fileVersionRetentions = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    FileBase: FileBaseSchema,
    FileMini: FileMiniSchema,
    FileVersionBase: FileVersionBaseSchema,
    FileVersionMini: FileVersionMiniSchema,
    FileVersionRetention: FileVersionRetentionSchema,
    FileVersionRetentions: FileVersionRetentionsSchema,
    RetentionPolicyBase: RetentionPolicyBaseSchema,
    RetentionPolicyMini: RetentionPolicyMiniSchema,
  })
  .get('/file_version_retentions', ({ query }) => { throw new Error('Not implemented') }, {
    query: FileVersionRetentionsModel.get_file_version_retentionsQuery,
    response: { 200: 'FileVersionRetentions', default: 'ClientError' },
    detail: {
      tags: ['File version retentions'],
      summary: 'List file version retentions',
      description: 'Retrieves all file version retentions for the given enterprise.',
      operationId: 'get_file_version_retentions',
    },
  })
  .get('/file_version_retentions/:file_version_retention_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: FileVersionRetentionsModel.get_file_version_retentions_idParams,
    response: { 200: 'FileVersionRetention', default: 'ClientError' },
    detail: {
      tags: ['File version retentions'],
      summary: 'Get retention on file',
      description: 'Returns information about a file version retention.',
      operationId: 'get_file_version_retentions_id',
    },
  })
