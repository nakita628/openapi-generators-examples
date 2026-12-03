import { Elysia } from 'elysia'
import {
  ArnSchema,
  ClientRequestTokenSchema,
  CreateWorldGenerationJobResponseSchema,
  CreatedAtSchema,
  FloorplanCountSchema,
  IdempotentParameterMismatchExceptionSchema,
  InteriorCountPerFloorplanSchema,
  InternalServerExceptionSchema,
  InvalidParameterExceptionSchema,
  LimitExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
  TagMapSchema,
  TagValueSchema,
  ThrottlingExceptionSchema,
  WorldCountSchema,
  WorldGenerationJobErrorCodeSchema,
  WorldGenerationJobStatusSchema,
} from '../../components/schemas'
import { CreateworldgenerationjobModel } from './model'

export const createworldgenerationjob = new Elysia()
  .model({
    Arn: ArnSchema,
    ClientRequestToken: ClientRequestTokenSchema,
    CreateWorldGenerationJobResponse: CreateWorldGenerationJobResponseSchema,
    CreatedAt: CreatedAtSchema,
    FloorplanCount: FloorplanCountSchema,
    IdempotentParameterMismatchException: IdempotentParameterMismatchExceptionSchema,
    InteriorCountPerFloorplan: InteriorCountPerFloorplanSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    TagMap: TagMapSchema,
    TagValue: TagValueSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    WorldCount: WorldCountSchema,
    WorldGenerationJobErrorCode: WorldGenerationJobErrorCodeSchema,
    WorldGenerationJobStatus: WorldGenerationJobStatusSchema,
  })
  .post('/createWorldGenerationJob', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: CreateworldgenerationjobModel.CreateWorldGenerationJobHeaders,
    body: CreateworldgenerationjobModel.CreateWorldGenerationJobBody,
    response: {
      200: 'CreateWorldGenerationJobResponse',
      480: 'ResourceNotFoundException',
      481: 'InvalidParameterException',
      482: 'InternalServerException',
      483: 'ThrottlingException',
      484: 'LimitExceededException',
      485: 'IdempotentParameterMismatchException',
      486: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description: 'Creates worlds using the specified template.',
      operationId: 'CreateWorldGenerationJob',
    },
  })
