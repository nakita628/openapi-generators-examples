import { Elysia } from 'elysia'
import {
  AWSAccountIdSchema,
  AccessDeniedExceptionSchema,
  BucketNameSchema,
  ClassificationTypeUpdateSchema,
  ErrorCodeSchema,
  ExceptionMessageSchema,
  FailedS3ResourceSchema,
  FailedS3ResourcesSchema,
  InternalExceptionSchema,
  InvalidInputExceptionSchema,
  PrefixSchema,
  S3ContinuousClassificationTypeSchema,
  S3OneTimeClassificationTypeSchema,
  S3ResourceSchema,
  S3ResourceClassificationUpdateSchema,
  S3ResourcesClassificationUpdateSchema,
  UpdateS3ResourcesRequestSchema,
  UpdateS3ResourcesResultSchema,
} from '../../components/schemas'
import { XAmzTargetMacieserviceUpdates3resourcesModel } from './model'

export const xAmzTargetMacieserviceUpdates3resources = new Elysia()
  .model({
    AWSAccountId: AWSAccountIdSchema,
    AccessDeniedException: AccessDeniedExceptionSchema,
    BucketName: BucketNameSchema,
    ClassificationTypeUpdate: ClassificationTypeUpdateSchema,
    ErrorCode: ErrorCodeSchema,
    ExceptionMessage: ExceptionMessageSchema,
    FailedS3Resource: FailedS3ResourceSchema,
    FailedS3Resources: FailedS3ResourcesSchema,
    InternalException: InternalExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    Prefix: PrefixSchema,
    S3ContinuousClassificationType: S3ContinuousClassificationTypeSchema,
    S3OneTimeClassificationType: S3OneTimeClassificationTypeSchema,
    S3Resource: S3ResourceSchema,
    S3ResourceClassificationUpdate: S3ResourceClassificationUpdateSchema,
    S3ResourcesClassificationUpdate: S3ResourcesClassificationUpdateSchema,
    UpdateS3ResourcesRequest: UpdateS3ResourcesRequestSchema,
    UpdateS3ResourcesResult: UpdateS3ResourcesResultSchema,
  })
  .post('/#X-Amz-Target=MacieService.UpdateS3Resources', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetMacieserviceUpdates3resourcesModel.UpdateS3ResourcesHeaders,
    body: 'UpdateS3ResourcesRequest',
    response: {
      200: 'UpdateS3ResourcesResult',
      480: 'InvalidInputException',
      481: 'AccessDeniedException',
      482: 'InternalException',
    },
    detail: {
      tags: [],
      description:
        "(Discontinued) Updates the classification types for the specified S3 resources. If <code>memberAccountId</code> isn't specified, the action updates the classification types of the S3 resources associated with Amazon Macie Classic for the current Macie Classic administrator account. If <code>memberAccountId</code> is specified, the action updates the classification types of the S3 resources associated with Macie Classic for the specified member account.",
      operationId: 'UpdateS3Resources',
    },
  })
