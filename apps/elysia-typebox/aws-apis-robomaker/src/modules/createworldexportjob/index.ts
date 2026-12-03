import { Elysia } from 'elysia'
import {
  ArnSchema,
  ClientRequestTokenSchema,
  CreateWorldExportJobResponseSchema,
  CreatedAtSchema,
  IamRoleSchema,
  IdempotentParameterMismatchExceptionSchema,
  InternalServerExceptionSchema,
  InvalidParameterExceptionSchema,
  OutputLocationSchema,
  ResourceNotFoundExceptionSchema,
  S3BucketSchema,
  S3KeySchema,
  ServiceUnavailableExceptionSchema,
  TagMapSchema,
  TagValueSchema,
  ThrottlingExceptionSchema,
  WorldExportJobErrorCodeSchema,
  WorldExportJobStatusSchema,
} from '../../components/schemas'
import { CreateworldexportjobModel } from './model'

export const createworldexportjob = new Elysia()
  .model({
    Arn: ArnSchema,
    ClientRequestToken: ClientRequestTokenSchema,
    CreateWorldExportJobResponse: CreateWorldExportJobResponseSchema,
    CreatedAt: CreatedAtSchema,
    IamRole: IamRoleSchema,
    IdempotentParameterMismatchException: IdempotentParameterMismatchExceptionSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    OutputLocation: OutputLocationSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    S3Bucket: S3BucketSchema,
    S3Key: S3KeySchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    TagMap: TagMapSchema,
    TagValue: TagValueSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    WorldExportJobErrorCode: WorldExportJobErrorCodeSchema,
    WorldExportJobStatus: WorldExportJobStatusSchema,
  })
  .post('/createWorldExportJob', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: CreateworldexportjobModel.CreateWorldExportJobHeaders,
    body: CreateworldexportjobModel.CreateWorldExportJobBody,
    response: {
      200: 'CreateWorldExportJobResponse',
      480: 'ResourceNotFoundException',
      481: 'InvalidParameterException',
      482: 'InternalServerException',
      483: 'ThrottlingException',
      484: 'IdempotentParameterMismatchException',
      485: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description: 'Creates a world export job.',
      operationId: 'CreateWorldExportJob',
    },
  })
