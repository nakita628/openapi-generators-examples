import { Elysia } from 'elysia'
import {
  DeleteRobotResponseSchema,
  InternalServerExceptionSchema,
  InvalidParameterExceptionSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { DeleterobotModel } from './model'

export const deleterobot = new Elysia()
  .model({
    DeleteRobotResponse: DeleteRobotResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post('/deleteRobot', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DeleterobotModel.DeleteRobotHeaders,
    body: DeleterobotModel.DeleteRobotBody,
    response: {
      200: 'DeleteRobotResponse',
      480: 'InvalidParameterException',
      481: 'InternalServerException',
      482: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes a robot.</p> <important> <p>This API will no longer be supported as of May 2, 2022. Use it to remove resources that were created for Deployment Service.</p> </important>',
      operationId: 'DeleteRobot',
    },
  })
