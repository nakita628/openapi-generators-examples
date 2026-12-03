import { Elysia } from 'elysia'
import {
  ArnSchema,
  DeregisterRobotResponseSchema,
  InternalServerExceptionSchema,
  InvalidParameterExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { DeregisterrobotModel } from './model'

export const deregisterrobot = new Elysia()
  .model({
    Arn: ArnSchema,
    DeregisterRobotResponse: DeregisterRobotResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post('/deregisterRobot', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DeregisterrobotModel.DeregisterRobotHeaders,
    body: DeregisterrobotModel.DeregisterRobotBody,
    response: {
      200: 'DeregisterRobotResponse',
      480: 'InvalidParameterException',
      481: 'InternalServerException',
      482: 'ThrottlingException',
      483: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deregisters a robot.</p> <important> <p>This API will no longer be supported as of May 2, 2022. Use it to remove resources that were created for Deployment Service.</p> </important>',
      operationId: 'DeregisterRobot',
    },
  })
