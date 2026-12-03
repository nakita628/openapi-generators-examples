import { Elysia } from 'elysia'
import {
  AWSAccountIdSchema,
  AccessDeniedExceptionSchema,
  BucketNameSchema,
  ClassificationTypeSchema,
  InternalExceptionSchema,
  InvalidInputExceptionSchema,
  ListS3ResourcesRequestSchema,
  ListS3ResourcesResultSchema,
  MaxResultsSchema,
  NextTokenSchema,
  PrefixSchema,
  S3ContinuousClassificationTypeSchema,
  S3OneTimeClassificationTypeSchema,
  S3ResourceClassificationSchema,
  S3ResourcesClassificationSchema,
} from '../../components/schemas'
import { XAmzTargetMacieserviceLists3resourcesModel } from './model'

export const xAmzTargetMacieserviceLists3resources = new Elysia()
  .model({
    AWSAccountId: AWSAccountIdSchema,
    AccessDeniedException: AccessDeniedExceptionSchema,
    BucketName: BucketNameSchema,
    ClassificationType: ClassificationTypeSchema,
    InternalException: InternalExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ListS3ResourcesRequest: ListS3ResourcesRequestSchema,
    ListS3ResourcesResult: ListS3ResourcesResultSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    Prefix: PrefixSchema,
    S3ContinuousClassificationType: S3ContinuousClassificationTypeSchema,
    S3OneTimeClassificationType: S3OneTimeClassificationTypeSchema,
    S3ResourceClassification: S3ResourceClassificationSchema,
    S3ResourcesClassification: S3ResourcesClassificationSchema,
  })
  .post('/#X-Amz-Target=MacieService.ListS3Resources', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetMacieserviceLists3resourcesModel.ListS3ResourcesQuery,
    headers: XAmzTargetMacieserviceLists3resourcesModel.ListS3ResourcesHeaders,
    body: 'ListS3ResourcesRequest',
    response: {
      200: 'ListS3ResourcesResult',
      480: 'InvalidInputException',
      481: 'AccessDeniedException',
      482: 'InternalException',
    },
    detail: {
      tags: [],
      description:
        "(Discontinued) Lists all the S3 resources associated with Amazon Macie Classic. If <code>memberAccountId</code> isn't specified, the action lists the S3 resources associated with Macie Classic for the current Macie Classic administrator account. If <code>memberAccountId</code> is specified, the action lists the S3 resources associated with Macie Classic for the specified member account. ",
      operationId: 'ListS3Resources',
    },
  })
