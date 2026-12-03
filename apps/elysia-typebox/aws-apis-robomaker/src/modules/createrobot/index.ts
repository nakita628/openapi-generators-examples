import { Elysia } from 'elysia'
import {
  ArchitectureSchema,
  ArnSchema,
  CreateRobotResponseSchema,
  CreatedAtSchema,
  IdSchema,
  InternalServerExceptionSchema,
  InvalidParameterExceptionSchema,
  LimitExceededExceptionSchema,
  NameSchema,
  ResourceAlreadyExistsExceptionSchema,
  TagMapSchema,
  TagValueSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { CreaterobotModel } from './model'

export const createrobot = new Elysia()
  .model({
    Architecture: ArchitectureSchema,
    Arn: ArnSchema,
    CreateRobotResponse: CreateRobotResponseSchema,
    CreatedAt: CreatedAtSchema,
    Id: IdSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    Name: NameSchema,
    ResourceAlreadyExistsException: ResourceAlreadyExistsExceptionSchema,
    TagMap: TagMapSchema,
    TagValue: TagValueSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post('/createRobot', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: CreaterobotModel.CreateRobotHeaders,
    body: CreaterobotModel.CreateRobotBody,
    response: {
      200: 'CreateRobotResponse',
      480: 'InvalidParameterException',
      481: 'InternalServerException',
      482: 'ThrottlingException',
      483: 'LimitExceededException',
      484: 'ResourceAlreadyExistsException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a robot.</p> <important> <p>This API is no longer supported and will throw an error if used.</p> </important>',
      operationId: 'CreateRobot',
    },
  })
