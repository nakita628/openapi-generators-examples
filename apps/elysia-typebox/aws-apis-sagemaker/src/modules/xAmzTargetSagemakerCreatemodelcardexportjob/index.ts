import { Elysia } from 'elysia'
import {
  ConflictExceptionSchema,
  CreateModelCardExportJobRequestSchema,
  CreateModelCardExportJobResponseSchema,
  EntityNameSchema,
  IntegerSchema,
  ModelCardExportJobArnSchema,
  ModelCardExportOutputConfigSchema,
  ResourceLimitExceededSchema,
  ResourceNotFoundSchema,
  S3UriSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerCreatemodelcardexportjobModel } from './model'

export const xAmzTargetSagemakerCreatemodelcardexportjob = new Elysia()
  .model({
    ConflictException: ConflictExceptionSchema,
    CreateModelCardExportJobRequest: CreateModelCardExportJobRequestSchema,
    CreateModelCardExportJobResponse: CreateModelCardExportJobResponseSchema,
    EntityName: EntityNameSchema,
    Integer: IntegerSchema,
    ModelCardExportJobArn: ModelCardExportJobArnSchema,
    ModelCardExportOutputConfig: ModelCardExportOutputConfigSchema,
    ResourceLimitExceeded: ResourceLimitExceededSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    S3Uri: S3UriSchema,
  })
  .post('/#X-Amz-Target=SageMaker.CreateModelCardExportJob', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerCreatemodelcardexportjobModel.CreateModelCardExportJobHeaders,
    body: 'CreateModelCardExportJobRequest',
    response: {
      200: 'CreateModelCardExportJobResponse',
      480: 'ResourceNotFound',
      481: 'ResourceLimitExceeded',
      482: 'ConflictException',
    },
    detail: {
      tags: [],
      description: 'Creates an Amazon SageMaker Model Card export job.',
      operationId: 'CreateModelCardExportJob',
    },
  })
