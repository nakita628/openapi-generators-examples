import { Elysia } from 'elysia'
import {
  CreateFleetResponseSchema,
  FleetArnSchema,
  InternalServerErrorExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceAlreadyExistsExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagValueSchema,
  TooManyRequestsExceptionSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { CreatefleetModel } from './model'

export const createfleet = new Elysia()
  .model({
    CreateFleetResponse: CreateFleetResponseSchema,
    FleetArn: FleetArnSchema,
    InternalServerErrorException: InternalServerErrorExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceAlreadyExistsException: ResourceAlreadyExistsExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagValue: TagValueSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .post('/createFleet', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: CreatefleetModel.CreateFleetHeaders,
    body: CreatefleetModel.CreateFleetBody,
    response: {
      200: 'CreateFleetResponse',
      480: 'UnauthorizedException',
      481: 'InternalServerErrorException',
      482: 'InvalidRequestException',
      483: 'ResourceNotFoundException',
      484: 'ResourceAlreadyExistsException',
      485: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description:
        'Creates a fleet. A fleet consists of resources and the configuration that delivers associated websites to authorized users who download and set up the Amazon WorkLink app.',
      operationId: 'CreateFleet',
    },
  })
