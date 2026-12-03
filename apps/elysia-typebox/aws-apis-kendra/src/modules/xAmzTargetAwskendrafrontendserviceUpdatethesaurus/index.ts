import { Elysia, t } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  DescriptionSchema,
  IndexIdSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  RoleArnSchema,
  S3BucketNameSchema,
  S3ObjectKeySchema,
  S3PathSchema,
  ThesaurusIdSchema,
  ThesaurusNameSchema,
  ThrottlingExceptionSchema,
  UpdateThesaurusRequestSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwskendrafrontendserviceUpdatethesaurusModel } from './model'

export const xAmzTargetAwskendrafrontendserviceUpdatethesaurus = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    Description: DescriptionSchema,
    IndexId: IndexIdSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RoleArn: RoleArnSchema,
    S3BucketName: S3BucketNameSchema,
    S3ObjectKey: S3ObjectKeySchema,
    S3Path: S3PathSchema,
    ThesaurusId: ThesaurusIdSchema,
    ThesaurusName: ThesaurusNameSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UpdateThesaurusRequest: UpdateThesaurusRequestSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSKendraFrontendService.UpdateThesaurus', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwskendrafrontendserviceUpdatethesaurusModel.UpdateThesaurusHeaders,
    body: 'UpdateThesaurusRequest',
    response: {
      200: t.Void(),
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
      482: 'ThrottlingException',
      483: 'AccessDeniedException',
      484: 'ConflictException',
      485: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Updates a thesaurus for an index.',
      operationId: 'UpdateThesaurus',
    },
  })
