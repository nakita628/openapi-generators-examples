import { Elysia } from 'elysia'
import {
  ErrorSchema,
  OperationStatusSchema,
  OperationStatusEnumSchema,
  PasswordUpdateContentSchema,
} from '../../components/schemas'
import { PasswordModel } from './model'

export const password = new Elysia()
  .model({
    Error: ErrorSchema,
    OperationStatus: OperationStatusSchema,
    OperationStatusEnum: OperationStatusEnumSchema,
    PasswordUpdateContent: PasswordUpdateContentSchema,
  })
  .post('/password', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PasswordUpdateContent',
    response: { 200: 'OperationStatus', 404: 'Error' },
    detail: {
      tags: ['User'],
      summary: 'Update your account password',
      description:
        'Password should contain at least one uppercase, lowercase character and one number',
      operationId: 'updatePassword',
    },
  })
