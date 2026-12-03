import { Elysia } from 'elysia'
import {
  ErrorSchema,
  FileOperationSchema,
  PermissionSchema,
  UserSchema,
  UserRoleSchema,
} from '../../components/schemas'
import { CollectionsImportModel } from './model'

export const collectionsImport = new Elysia()
  .model({
    Error: ErrorSchema,
    FileOperation: FileOperationSchema,
    Permission: PermissionSchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
  })
  .post('/collections.import', ({ body }) => { throw new Error('Not implemented') }, {
    body: CollectionsImportModel.collectionsImportBody,
    response: {
      200: CollectionsImportModel.collectionsImportResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: CollectionsImportModel.collectionsImportResponse429,
    },
    detail: {
      tags: ['Collections'],
      summary: 'Import documents into a new collection',
      description:
        'Import a file that was previously uploaded through `attachments.create` and create a new collection from its contents. The endpoint returns a `FileOperation` that can be queried to track the progress of the import.',
      operationId: 'collectionsImport',
    },
  })
