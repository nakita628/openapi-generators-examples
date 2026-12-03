import { Elysia } from 'elysia'
import {
  AWSAccountIdSchema,
  AccessDeniedExceptionSchema,
  AssociateS3ResourcesRequestSchema,
  AssociateS3ResourcesResultSchema,
  BucketNameSchema,
  ClassificationTypeSchema,
  ErrorCodeSchema,
  ExceptionMessageSchema,
  FailedS3ResourceSchema,
  FailedS3ResourcesSchema,
  InternalExceptionSchema,
  InvalidInputExceptionSchema,
  LimitExceededExceptionSchema,
  PrefixSchema,
  S3ContinuousClassificationTypeSchema,
  S3OneTimeClassificationTypeSchema,
  S3ResourceSchema,
  S3ResourceClassificationSchema,
  S3ResourcesClassificationSchema,
} from '../../components/schemas'
import { XAmzTargetMacieserviceAssociates3resourcesModel } from './model'

export const xAmzTargetMacieserviceAssociates3resources = new Elysia()
  .model({
    AWSAccountId: AWSAccountIdSchema,
    AccessDeniedException: AccessDeniedExceptionSchema,
    AssociateS3ResourcesRequest: AssociateS3ResourcesRequestSchema,
    AssociateS3ResourcesResult: AssociateS3ResourcesResultSchema,
    BucketName: BucketNameSchema,
    ClassificationType: ClassificationTypeSchema,
    ErrorCode: ErrorCodeSchema,
    ExceptionMessage: ExceptionMessageSchema,
    FailedS3Resource: FailedS3ResourceSchema,
    FailedS3Resources: FailedS3ResourcesSchema,
    InternalException: InternalExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    Prefix: PrefixSchema,
    S3ContinuousClassificationType: S3ContinuousClassificationTypeSchema,
    S3OneTimeClassificationType: S3OneTimeClassificationTypeSchema,
    S3Resource: S3ResourceSchema,
    S3ResourceClassification: S3ResourceClassificationSchema,
    S3ResourcesClassification: S3ResourcesClassificationSchema,
  })
  .post('/#X-Amz-Target=MacieService.AssociateS3Resources', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetMacieserviceAssociates3resourcesModel.AssociateS3ResourcesHeaders,
    body: 'AssociateS3ResourcesRequest',
    response: {
      200: 'AssociateS3ResourcesResult',
      480: 'InvalidInputException',
      481: 'AccessDeniedException',
      482: 'LimitExceededException',
      483: 'InternalException',
    },
    detail: {
      tags: [],
      description:
        "(Discontinued) Associates specified S3 resources with Amazon Macie Classic for monitoring and data classification. If <code>memberAccountId</code> isn't specified, the action associates specified S3 resources with Macie Classic for the current Macie Classic administrator account. If <code>memberAccountId</code> is specified, the action associates specified S3 resources with Macie Classic for the specified member account.",
      operationId: 'AssociateS3Resources',
    },
  })
