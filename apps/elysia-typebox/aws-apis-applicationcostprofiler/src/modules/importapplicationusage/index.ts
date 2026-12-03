import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ImportApplicationUsageResultSchema,
  ImportIdSchema,
  InternalServerExceptionSchema,
  S3BucketSchema,
  S3BucketRegionSchema,
  S3KeySchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { ImportapplicationusageModel } from './model'

export const importapplicationusage = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ImportApplicationUsageResult: ImportApplicationUsageResultSchema,
    ImportId: ImportIdSchema,
    InternalServerException: InternalServerExceptionSchema,
    S3Bucket: S3BucketSchema,
    S3BucketRegion: S3BucketRegionSchema,
    S3Key: S3KeySchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/importApplicationUsage', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ImportapplicationusageModel.ImportApplicationUsageHeaders,
    body: ImportapplicationusageModel.ImportApplicationUsageBody,
    response: {
      200: 'ImportApplicationUsageResult',
      480: 'InternalServerException',
      481: 'ThrottlingException',
      482: 'ValidationException',
      483: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Ingests application usage data from Amazon Simple Storage Service (Amazon S3).</p> <p>The data must already exist in the S3 location. As part of the action, AWS Application Cost Profiler copies the object from your S3 bucket to an S3 bucket owned by Amazon for processing asynchronously.</p>',
      operationId: 'ImportApplicationUsage',
    },
  })
