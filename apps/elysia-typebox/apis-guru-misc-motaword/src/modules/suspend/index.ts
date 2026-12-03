import { Elysia } from 'elysia'
import {
  ErrorSchema,
  OperationStatusSchema,
  OperationStatusEnumSchema,
  SuspendUserRequestSchema,
} from '../../components/schemas'
import { SuspendModel } from './model'

export const suspend = new Elysia()
  .model({
    Error: ErrorSchema,
    OperationStatus: OperationStatusSchema,
    OperationStatusEnum: OperationStatusEnumSchema,
    SuspendUserRequest: SuspendUserRequestSchema,
  })
  .post('/:userId/suspend', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SuspendModel.suspendUserParams,
    body: 'SuspendUserRequest',
    response: { 200: 'OperationStatus', 404: 'Error' },
    detail: { tags: ['User'], operationId: 'suspendUser', security: [{ mwoAuth: ['privileged'] }] },
  })
