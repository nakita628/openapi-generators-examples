import { Elysia } from 'elysia'
import {
  ErrorSchema,
  FileOperationSchema,
  UserSchema,
  UserRoleSchema,
} from '../../components/schemas'
import { CollectionsExportModel } from './model'

export const collectionsExport = new Elysia()
  .model({
    Error: ErrorSchema,
    FileOperation: FileOperationSchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
  })
  .post('/collections.export', ({ body }) => { throw new Error('Not implemented') }, {
    body: CollectionsExportModel.collectionsExportBody,
    response: {
      200: CollectionsExportModel.collectionsExportResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: CollectionsExportModel.collectionsExportResponse429,
    },
    detail: {
      tags: ['Collections'],
      summary: 'Export a collection',
      description:
        'Triggers a bulk export of the collection in markdown format and their attachments. If documents are nested then they will be nested in folders inside the zip file. The endpoint returns a `FileOperation` that can be queried to track the progress of the export and get the url for the final file.',
      operationId: 'collectionsExport',
    },
  })
