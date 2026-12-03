import { Elysia } from 'elysia'
import {
  ArchitectureSchema,
  ArnSchema,
  CreatedAtSchema,
  DeploymentStatusSchema,
  DescribeFleetResponseSchema,
  IdSchema,
  InternalServerExceptionSchema,
  InvalidParameterExceptionSchema,
  NameSchema,
  ResourceNotFoundExceptionSchema,
  RobotSchema,
  RobotStatusSchema,
  RobotsSchema,
  TagMapSchema,
  TagValueSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { DescribefleetModel } from './model'

export const describefleet = new Elysia()
  .model({
    Architecture: ArchitectureSchema,
    Arn: ArnSchema,
    CreatedAt: CreatedAtSchema,
    DeploymentStatus: DeploymentStatusSchema,
    DescribeFleetResponse: DescribeFleetResponseSchema,
    Id: IdSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    Name: NameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Robot: RobotSchema,
    RobotStatus: RobotStatusSchema,
    Robots: RobotsSchema,
    TagMap: TagMapSchema,
    TagValue: TagValueSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post('/describeFleet', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DescribefleetModel.DescribeFleetHeaders,
    body: DescribefleetModel.DescribeFleetBody,
    response: {
      200: 'DescribeFleetResponse',
      480: 'ResourceNotFoundException',
      481: 'InvalidParameterException',
      482: 'InternalServerException',
      483: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        '<p>Describes a fleet.</p> <important> <p>This API will no longer be supported as of May 2, 2022. Use it to remove resources that were created for Deployment Service.</p> </important>',
      operationId: 'DescribeFleet',
    },
  })
