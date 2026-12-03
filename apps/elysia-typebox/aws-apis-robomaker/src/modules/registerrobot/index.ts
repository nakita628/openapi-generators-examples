import { Elysia } from 'elysia'
import {
  ArnSchema,
  InternalServerExceptionSchema,
  InvalidParameterExceptionSchema,
  LimitExceededExceptionSchema,
  RegisterRobotResponseSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { RegisterrobotModel } from './model'

export const registerrobot = new Elysia()
  .model({
    Arn: ArnSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    RegisterRobotResponse: RegisterRobotResponseSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post('/registerRobot', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: RegisterrobotModel.RegisterRobotHeaders,
    body: RegisterrobotModel.RegisterRobotBody,
    response: {
      200: 'RegisterRobotResponse',
      480: 'InvalidParameterException',
      481: 'InternalServerException',
      482: 'ThrottlingException',
      483: 'LimitExceededException',
      484: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Registers a robot with a fleet.</p> <important> <p>This API is no longer supported and will throw an error if used.</p> </important>',
      operationId: 'RegisterRobot',
    },
  })
