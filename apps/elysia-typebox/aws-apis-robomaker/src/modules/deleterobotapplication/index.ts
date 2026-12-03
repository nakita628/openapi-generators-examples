import { Elysia } from 'elysia'
import {
  DeleteRobotApplicationResponseSchema,
  InternalServerExceptionSchema,
  InvalidParameterExceptionSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { DeleterobotapplicationModel } from './model'

export const deleterobotapplication = new Elysia()
  .model({
    DeleteRobotApplicationResponse: DeleteRobotApplicationResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post('/deleteRobotApplication', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DeleterobotapplicationModel.DeleteRobotApplicationHeaders,
    body: DeleterobotapplicationModel.DeleteRobotApplicationBody,
    response: {
      200: 'DeleteRobotApplicationResponse',
      480: 'InvalidParameterException',
      481: 'ThrottlingException',
      482: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Deletes a robot application.',
      operationId: 'DeleteRobotApplication',
    },
  })
