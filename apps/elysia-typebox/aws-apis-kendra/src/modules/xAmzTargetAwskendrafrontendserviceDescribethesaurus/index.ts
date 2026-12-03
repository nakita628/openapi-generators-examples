import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DescribeThesaurusRequestSchema,
  DescribeThesaurusResponseSchema,
  DescriptionSchema,
  ErrorMessageSchema,
  IndexIdSchema,
  InternalServerExceptionSchema,
  LongSchema,
  ResourceNotFoundExceptionSchema,
  RoleArnSchema,
  S3BucketNameSchema,
  S3ObjectKeySchema,
  S3PathSchema,
  ThesaurusIdSchema,
  ThesaurusNameSchema,
  ThesaurusStatusSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwskendrafrontendserviceDescribethesaurusModel } from './model'

export const xAmzTargetAwskendrafrontendserviceDescribethesaurus = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DescribeThesaurusRequest: DescribeThesaurusRequestSchema,
    DescribeThesaurusResponse: DescribeThesaurusResponseSchema,
    Description: DescriptionSchema,
    ErrorMessage: ErrorMessageSchema,
    IndexId: IndexIdSchema,
    InternalServerException: InternalServerExceptionSchema,
    Long: LongSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RoleArn: RoleArnSchema,
    S3BucketName: S3BucketNameSchema,
    S3ObjectKey: S3ObjectKeySchema,
    S3Path: S3PathSchema,
    ThesaurusId: ThesaurusIdSchema,
    ThesaurusName: ThesaurusNameSchema,
    ThesaurusStatus: ThesaurusStatusSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSKendraFrontendService.DescribeThesaurus', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwskendrafrontendserviceDescribethesaurusModel.DescribeThesaurusHeaders,
    body: 'DescribeThesaurusRequest',
    response: {
      200: 'DescribeThesaurusResponse',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
      482: 'ThrottlingException',
      483: 'AccessDeniedException',
      484: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Gets information about an existing Amazon Kendra thesaurus.',
      operationId: 'DescribeThesaurus',
    },
  })
