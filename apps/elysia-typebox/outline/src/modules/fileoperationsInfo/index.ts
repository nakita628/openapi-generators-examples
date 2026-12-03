import { Elysia } from 'elysia'
import {
  ErrorSchema,
  FileOperationSchema,
  UserSchema,
  UserRoleSchema,
} from '../../components/schemas'
import { FileoperationsInfoModel } from './model'

export const fileoperationsInfo = new Elysia()
  .model({
    Error: ErrorSchema,
    FileOperation: FileOperationSchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
  })
  .post('/fileOperations.info', ({ body }) => { throw new Error('Not implemented') }, {
    body: FileoperationsInfoModel.fileOperationsInfoBody,
    response: {
      200: FileoperationsInfoModel.fileOperationsInfoResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: FileoperationsInfoModel.fileOperationsInfoResponse429,
    },
    detail: {
      tags: ['FileOperations'],
      summary: 'Retrieve a file operation',
      description:
        'Retrieve the details and current status of a file operation by its unique identifier. File operations represent long-running import or export tasks.',
      operationId: 'fileOperationsInfo',
    },
  })
