import { Elysia } from 'elysia'
import {
  ErrorSchema,
  FileOperationSchema,
  UserSchema,
  UserRoleSchema,
} from '../../components/schemas'
import { RevisionsExportModel } from './model'

export const revisionsExport = new Elysia()
  .model({
    Error: ErrorSchema,
    FileOperation: FileOperationSchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
  })
  .post('/revisions.export', ({ body }) => { throw new Error('Not implemented') }, {
    body: RevisionsExportModel.revisionsExportBody,
    response: {
      200: RevisionsExportModel.revisionsExportResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: RevisionsExportModel.revisionsExportResponse429,
    },
    detail: {
      tags: ['Revisions'],
      summary: 'Export a revision',
      description:
        'Triggers an export of a single revision to a file. The endpoint returns a `FileOperation` that can be queried to track the progress of the export and get the url for the final file.',
      operationId: 'revisionsExport',
    },
  })
