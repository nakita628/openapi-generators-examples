import { Elysia } from 'elysia'
import {
  ErrorSchema,
  FileOperationSchema,
  PaginationSchema,
  SortingSchema,
  UserSchema,
  UserRoleSchema,
} from '../../components/schemas'
import { FileoperationsListModel } from './model'

export const fileoperationsList = new Elysia()
  .model({
    Error: ErrorSchema,
    FileOperation: FileOperationSchema,
    Pagination: PaginationSchema,
    Sorting: SortingSchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
  })
  .post('/fileOperations.list', ({ body }) => { throw new Error('Not implemented') }, {
    body: FileoperationsListModel.fileOperationsListBody,
    response: {
      200: FileoperationsListModel.fileOperationsListResponse200,
      401: 'Error',
      403: 'Error',
      429: FileoperationsListModel.fileOperationsListResponse429,
    },
    detail: {
      tags: ['FileOperations'],
      summary: 'List all file operations',
      description:
        'List all file operations for the current workspace, filtered by type (import or export).',
      operationId: 'fileOperationsList',
    },
  })
