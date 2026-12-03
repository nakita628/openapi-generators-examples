import { Elysia } from 'elysia'
import {
  ArnSchema,
  CreatedAtSchema,
  DeploymentStatusSchema,
  FilterSchema,
  FilterValuesSchema,
  FleetSchema,
  FleetsSchema,
  InternalServerExceptionSchema,
  InvalidParameterExceptionSchema,
  ListFleetsResponseSchema,
  NameSchema,
  PaginationTokenSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { ListfleetsModel } from './model'

export const listfleets = new Elysia()
  .model({
    Arn: ArnSchema,
    CreatedAt: CreatedAtSchema,
    DeploymentStatus: DeploymentStatusSchema,
    Filter: FilterSchema,
    FilterValues: FilterValuesSchema,
    Fleet: FleetSchema,
    Fleets: FleetsSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ListFleetsResponse: ListFleetsResponseSchema,
    Name: NameSchema,
    PaginationToken: PaginationTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post('/listFleets', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ListfleetsModel.ListFleetsQuery,
    headers: ListfleetsModel.ListFleetsHeaders,
    body: ListfleetsModel.ListFleetsBody,
    response: {
      200: 'ListFleetsResponse',
      480: 'ResourceNotFoundException',
      481: 'InvalidParameterException',
      482: 'InternalServerException',
      483: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of fleets. You can optionally provide filters to retrieve specific fleets.</p> <important> <p>This API will no longer be supported as of May 2, 2022. Use it to remove resources that were created for Deployment Service.</p> </important>',
      operationId: 'ListFleets',
    },
  })
