import { Elysia } from 'elysia'
import {
  DeleteGroupResultSchema,
  InvalidRequestExceptionSchema,
  ThrottledExceptionSchema,
} from '../../components/schemas'
import { DeletegroupModel } from './model'

export const deletegroup = new Elysia()
  .model({
    DeleteGroupResult: DeleteGroupResultSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ThrottledException: ThrottledExceptionSchema,
  })
  .post('/DeleteGroup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DeletegroupModel.DeleteGroupHeaders,
    body: DeletegroupModel.DeleteGroupBody,
    response: {
      200: 'DeleteGroupResult',
      480: 'InvalidRequestException',
      481: 'ThrottledException',
    },
    detail: { tags: [], description: 'Deletes a group resource.', operationId: 'DeleteGroup' },
  })
