import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  CreateBatchImportJobRequestSchema,
  CreateBatchImportJobResultSchema,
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
} from '../../components/schemas'
import { XAmzTargetAwshawksnestservicefacadeCreatebatchimportjobModel } from './model'

export const xAmzTargetAwshawksnestservicefacadeCreatebatchimportjob = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    CreateBatchImportJobRequest: CreateBatchImportJobRequestSchema,
    CreateBatchImportJobResult: CreateBatchImportJobResultSchema,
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
  })
  .post(
    '/#X-Amz-Target=AWSHawksNestServiceFacade.CreateBatchImportJob',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwshawksnestservicefacadeCreatebatchimportjobModel.CreateBatchImportJobHeaders,
      body: 'CreateBatchImportJobRequest',
      response: {
        200: 'CreateBatchImportJobResult',
        480: 'ValidationException',
        481: 'ResourceNotFoundException',
        482: 'InternalServerException',
        483: 'ThrottlingException',
        484: 'AccessDeniedException',
      },
      detail: {
        tags: [],
        description: 'Creates a batch import job. ',
        operationId: 'CreateBatchImportJob',
      },
    },
  )
