import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  CreateBatchPredictionJobRequestSchema,
  CreateBatchPredictionJobResultSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  IamRoleArnSchema,
  IdentifierSchema,
  S3BucketLocationSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
  WholeNumberVersionStringSchema,
} from '../../components/schemas'
import { XAmzTargetAwshawksnestservicefacadeCreatebatchpredictionjobModel } from './model'

export const xAmzTargetAwshawksnestservicefacadeCreatebatchpredictionjob = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    CreateBatchPredictionJobRequest: CreateBatchPredictionJobRequestSchema,
    CreateBatchPredictionJobResult: CreateBatchPredictionJobResultSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Tag: TagSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
    IamRoleArn: IamRoleArnSchema,
    Identifier: IdentifierSchema,
    S3BucketLocation: S3BucketLocationSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
    WholeNumberVersionString: WholeNumberVersionStringSchema,
  })
  .post(
    '/#X-Amz-Target=AWSHawksNestServiceFacade.CreateBatchPredictionJob',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwshawksnestservicefacadeCreatebatchpredictionjobModel.CreateBatchPredictionJobHeaders,
      body: 'CreateBatchPredictionJobRequest',
      response: {
        200: 'CreateBatchPredictionJobResult',
        480: 'ValidationException',
        481: 'InternalServerException',
        482: 'ThrottlingException',
        483: 'AccessDeniedException',
        484: 'ResourceNotFoundException',
      },
      detail: {
        tags: [],
        description: 'Creates a batch prediction job.',
        operationId: 'CreateBatchPredictionJob',
      },
    },
  )
