import { Elysia } from 'elysia'
import {
  DescribeModelCardExportJobRequestSchema,
  DescribeModelCardExportJobResponseSchema,
  EntityNameSchema,
  FailureReasonSchema,
  IntegerSchema,
  ModelCardExportArtifactsSchema,
  ModelCardExportJobArnSchema,
  ModelCardExportJobStatusSchema,
  ModelCardExportOutputConfigSchema,
  ResourceNotFoundSchema,
  S3UriSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerDescribemodelcardexportjobModel } from './model'

export const xAmzTargetSagemakerDescribemodelcardexportjob = new Elysia()
  .model({
    DescribeModelCardExportJobRequest: DescribeModelCardExportJobRequestSchema,
    DescribeModelCardExportJobResponse: DescribeModelCardExportJobResponseSchema,
    EntityName: EntityNameSchema,
    FailureReason: FailureReasonSchema,
    Integer: IntegerSchema,
    ModelCardExportArtifacts: ModelCardExportArtifactsSchema,
    ModelCardExportJobArn: ModelCardExportJobArnSchema,
    ModelCardExportJobStatus: ModelCardExportJobStatusSchema,
    ModelCardExportOutputConfig: ModelCardExportOutputConfigSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    S3Uri: S3UriSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=SageMaker.DescribeModelCardExportJob', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerDescribemodelcardexportjobModel.DescribeModelCardExportJobHeaders,
    body: 'DescribeModelCardExportJobRequest',
    response: { 200: 'DescribeModelCardExportJobResponse', 480: 'ResourceNotFound' },
    detail: {
      tags: [],
      description: 'Describes an Amazon SageMaker Model Card export job.',
      operationId: 'DescribeModelCardExportJob',
    },
  })
