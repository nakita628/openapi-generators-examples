import { Elysia } from 'elysia'
import {
  AwsUserArnSchema,
  EntityIdSchema,
  EntityNameSchema,
  EntityStatusSchema,
  EpochTimeSchema,
  GetEvaluationInputSchema,
  GetEvaluationOutputSchema,
  InternalServerExceptionSchema,
  InvalidInputExceptionSchema,
  LongTypeSchema,
  MessageSchema,
  PerformanceMetricsSchema,
  PerformanceMetricsPropertiesSchema,
  PerformanceMetricsPropertyValueSchema,
  PresignedS3UrlSchema,
  ResourceNotFoundExceptionSchema,
  S3UrlSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonml20141212GetevaluationModel } from './model'

export const xAmzTargetAmazonml20141212Getevaluation = new Elysia()
  .model({
    AwsUserArn: AwsUserArnSchema,
    EntityId: EntityIdSchema,
    EntityName: EntityNameSchema,
    EntityStatus: EntityStatusSchema,
    EpochTime: EpochTimeSchema,
    GetEvaluationInput: GetEvaluationInputSchema,
    GetEvaluationOutput: GetEvaluationOutputSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    LongType: LongTypeSchema,
    Message: MessageSchema,
    PerformanceMetrics: PerformanceMetricsSchema,
    PerformanceMetricsProperties: PerformanceMetricsPropertiesSchema,
    PerformanceMetricsPropertyValue: PerformanceMetricsPropertyValueSchema,
    PresignedS3Url: PresignedS3UrlSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    S3Url: S3UrlSchema,
  })
  .post('/#X-Amz-Target=AmazonML_20141212.GetEvaluation', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonml20141212GetevaluationModel.GetEvaluationHeaders,
    body: 'GetEvaluationInput',
    response: {
      200: 'GetEvaluationOutput',
      480: 'InvalidInputException',
      481: 'ResourceNotFoundException',
      482: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Returns an <code>Evaluation</code> that includes metadata as well as the current status of the <code>Evaluation</code>.',
      operationId: 'GetEvaluation',
    },
  })
