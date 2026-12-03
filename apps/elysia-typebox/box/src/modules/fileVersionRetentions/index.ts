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
  RetentionPolicyMaxExtensionLengthResponseSchema,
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
    RetentionPolicyMaxExtensionLengthResponse: RetentionPolicyMaxExtensionLengthResponseSchema,
  })
  .get('/file_version_retentions', ({ query }) => { throw new Error('Not implemented') }, {
    query: FileVersionRetentionsModel.get_file_version_retentionsQuery,
    response: { 200: 'FileVersionRetentions', default: 'ClientError' },
    detail: {
      tags: ['File version retentions'],
      summary: 'List file version retentions',
      description:
        'Retrieves all file version retentions for the given enterprise.\n\n**Note**:\nFile retention API is now **deprecated**.\nTo get information about files and file versions under retention,\nsee [files under retention](https://developer.box.com/reference/get-retention-policy-assignments-id-files-under-retention) or [file versions under retention](https://developer.box.com/reference/get-retention-policy-assignments-id-file-versions-under-retention) endpoints.',
      operationId: 'get_file_version_retentions',
    },
  })
  .get('/file_version_retentions/:file_version_retention_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: FileVersionRetentionsModel.get_file_version_retentions_idParams,
    response: { 200: 'FileVersionRetention', default: 'ClientError' },
    detail: {
      tags: ['File version retentions'],
      summary: 'Get retention on file',
      description:
        'Returns information about a file version retention.\n\n**Note**:\nFile retention API is now **deprecated**.\nTo get information about files and file versions under retention,\nsee [files under retention](https://developer.box.com/reference/get-retention-policy-assignments-id-files-under-retention) or [file versions under retention](https://developer.box.com/reference/get-retention-policy-assignments-id-file-versions-under-retention) endpoints.',
      operationId: 'get_file_version_retentions_id',
    },
  })
