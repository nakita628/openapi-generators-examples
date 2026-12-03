import { Elysia } from 'elysia'
import {
  ArchitectureSchema,
  ArnSchema,
  CreatedAtSchema,
  FilterSchema,
  FilterValuesSchema,
  IdSchema,
  InternalServerExceptionSchema,
  InvalidParameterExceptionSchema,
  ListRobotsResponseSchema,
  NameSchema,
  PaginationTokenSchema,
  ResourceNotFoundExceptionSchema,
  RobotSchema,
  RobotStatusSchema,
  RobotsSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { ListrobotsModel } from './model'

export const listrobots = new Elysia()
  .model({
    Architecture: ArchitectureSchema,
    Arn: ArnSchema,
    CreatedAt: CreatedAtSchema,
    Filter: FilterSchema,
    FilterValues: FilterValuesSchema,
    Id: IdSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ListRobotsResponse: ListRobotsResponseSchema,
    Name: NameSchema,
    PaginationToken: PaginationTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Robot: RobotSchema,
    RobotStatus: RobotStatusSchema,
    Robots: RobotsSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post('/listRobots', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ListrobotsModel.ListRobotsQuery,
    headers: ListrobotsModel.ListRobotsHeaders,
    body: ListrobotsModel.ListRobotsBody,
    response: {
      200: 'ListRobotsResponse',
      480: 'ResourceNotFoundException',
      481: 'InvalidParameterException',
      482: 'InternalServerException',
      483: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of robots. You can optionally provide filters to retrieve specific robots.</p> <important> <p>This API will no longer be supported as of May 2, 2022. Use it to remove resources that were created for Deployment Service.</p> </important>',
      operationId: 'ListRobots',
    },
  })
