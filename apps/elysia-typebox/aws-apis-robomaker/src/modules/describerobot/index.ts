import { Elysia } from 'elysia'
import {
  ArchitectureSchema,
  ArnSchema,
  CreatedAtSchema,
  DescribeRobotResponseSchema,
  IdSchema,
  InternalServerExceptionSchema,
  InvalidParameterExceptionSchema,
  NameSchema,
  ResourceNotFoundExceptionSchema,
  RobotStatusSchema,
  TagMapSchema,
  TagValueSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { DescriberobotModel } from './model'

export const describerobot = new Elysia()
  .model({
    Architecture: ArchitectureSchema,
    Arn: ArnSchema,
    CreatedAt: CreatedAtSchema,
    DescribeRobotResponse: DescribeRobotResponseSchema,
    Id: IdSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    Name: NameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RobotStatus: RobotStatusSchema,
    TagMap: TagMapSchema,
    TagValue: TagValueSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post('/describeRobot', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DescriberobotModel.DescribeRobotHeaders,
    body: DescriberobotModel.DescribeRobotBody,
    response: {
      200: 'DescribeRobotResponse',
      480: 'ResourceNotFoundException',
      481: 'InvalidParameterException',
      482: 'InternalServerException',
      483: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        '<p>Describes a robot.</p> <important> <p>This API will no longer be supported as of May 2, 2022. Use it to remove resources that were created for Deployment Service.</p> </important>',
      operationId: 'DescribeRobot',
    },
  })
