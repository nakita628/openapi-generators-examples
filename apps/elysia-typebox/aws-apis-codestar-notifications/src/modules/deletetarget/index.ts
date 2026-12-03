import { Elysia } from 'elysia'
import { DeleteTargetResultSchema, ValidationExceptionSchema } from '../../components/schemas'
import { DeletetargetModel } from './model'

export const deletetarget = new Elysia()
  .model({
    DeleteTargetResult: DeleteTargetResultSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/deleteTarget', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DeletetargetModel.DeleteTargetHeaders,
    body: DeletetargetModel.DeleteTargetBody,
    response: { 200: 'DeleteTargetResult', 480: 'ValidationException' },
    detail: {
      tags: [],
      description: 'Deletes a specified target for notifications.',
      operationId: 'DeleteTarget',
    },
  })
