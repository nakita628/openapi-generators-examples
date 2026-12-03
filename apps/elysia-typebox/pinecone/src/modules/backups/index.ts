import { Elysia, t } from 'elysia'
import {
  BackupListSchema,
  BackupModelSchema,
  CreateIndexFromBackupRequestSchema,
  CreateIndexFromBackupResponseSchema,
  DeletionProtectionSchema,
  ErrorResponseSchema,
  IndexTagsSchema,
  PaginationResponseSchema,
} from '../../components/schemas'
import { BackupsModel } from './model'

export const backups = new Elysia()
  .model({
    BackupList: BackupListSchema,
    BackupModel: BackupModelSchema,
    CreateIndexFromBackupRequest: CreateIndexFromBackupRequestSchema,
    CreateIndexFromBackupResponse: CreateIndexFromBackupResponseSchema,
    DeletionProtection: DeletionProtectionSchema,
    ErrorResponse: ErrorResponseSchema,
    IndexTags: IndexTagsSchema,
    PaginationResponse: PaginationResponseSchema,
  })
  .get('/backups', ({ query }) => { throw new Error('Not implemented') }, {
    query: BackupsModel.list_project_backupsQuery,
    response: { 200: 'BackupList', 401: 'ErrorResponse', 500: 'ErrorResponse' },
    detail: {
      tags: ['Manage Indexes'],
      summary: 'List backups for all indexes in a project',
      description: 'List all backups for a project.',
      operationId: 'list_project_backups',
    },
  })
  .get('/backups/:backup_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: BackupsModel.describe_backupParams,
    response: {
      200: 'BackupModel',
      401: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Manage Indexes'],
      summary: 'Describe a backup',
      description: 'Get a description of a backup.',
      operationId: 'describe_backup',
    },
  })
  .delete('/backups/:backup_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: BackupsModel.delete_backupParams,
    response: {
      202: t.Void(),
      401: 'ErrorResponse',
      404: 'ErrorResponse',
      412: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Manage Indexes'],
      summary: 'Delete a backup',
      description: 'Delete a backup.',
      operationId: 'delete_backup',
    },
  })
  .post('/backups/:backup_id/create-index', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: BackupsModel.create_index_from_backup_operationParams,
    body: 'CreateIndexFromBackupRequest',
    response: {
      202: 'CreateIndexFromBackupResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      409: 'ErrorResponse',
      422: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Manage Indexes'],
      summary: 'Create an index from a backup',
      description: 'Create an index from a backup.',
      operationId: 'create_index_from_backup_operation',
    },
  })
