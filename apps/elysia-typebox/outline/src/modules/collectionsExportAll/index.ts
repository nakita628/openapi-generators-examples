import { Elysia } from 'elysia'
import {
  ErrorSchema,
  FileOperationSchema,
  UserSchema,
  UserRoleSchema,
} from '../../components/schemas'
import { CollectionsExportAllModel } from './model'

export const collectionsExportAll = new Elysia()
  .model({
    Error: ErrorSchema,
    FileOperation: FileOperationSchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
  })
  .post('/collections.export_all', ({ body }) => { throw new Error('Not implemented') }, {
    body: CollectionsExportAllModel.collectionsExportAllBody,
    response: {
      200: CollectionsExportAllModel.collectionsExportAllResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: CollectionsExportAllModel.collectionsExportAllResponse429,
    },
    detail: {
      tags: ['Collections'],
      summary: 'Export all collections',
      description:
        'Triggers a bulk export of multiple collections and their documents. The endpoint returns a `FileOperation` that can be queried through the fileOperations endpoint to track the progress of the export and get the url for the final file.',
      operationId: 'collectionsExportAll',
    },
  })
