import { Elysia } from 'elysia'
import {
  AwsUserArnSchema,
  EntityIdSchema,
  EntityNameSchema,
  EntityStatusSchema,
  EpochTimeSchema,
  GetBatchPredictionInputSchema,
  GetBatchPredictionOutputSchema,
  InternalServerExceptionSchema,
  InvalidInputExceptionSchema,
  LongTypeSchema,
  MessageSchema,
  PresignedS3UrlSchema,
  ResourceNotFoundExceptionSchema,
  S3UrlSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonml20141212GetbatchpredictionModel } from './model'

export const xAmzTargetAmazonml20141212Getbatchprediction = new Elysia()
  .model({
    AwsUserArn: AwsUserArnSchema,
    EntityId: EntityIdSchema,
    EntityName: EntityNameSchema,
    EntityStatus: EntityStatusSchema,
    EpochTime: EpochTimeSchema,
    GetBatchPredictionInput: GetBatchPredictionInputSchema,
    GetBatchPredictionOutput: GetBatchPredictionOutputSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    LongType: LongTypeSchema,
    Message: MessageSchema,
    PresignedS3Url: PresignedS3UrlSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    S3Url: S3UrlSchema,
  })
  .post('/#X-Amz-Target=AmazonML_20141212.GetBatchPrediction', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonml20141212GetbatchpredictionModel.GetBatchPredictionHeaders,
    body: 'GetBatchPredictionInput',
    response: {
      200: 'GetBatchPredictionOutput',
      480: 'InvalidInputException',
      481: 'ResourceNotFoundException',
      482: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Returns a <code>BatchPrediction</code> that includes detailed metadata, status, and data file information for a <code>Batch Prediction</code> request.',
      operationId: 'GetBatchPrediction',
    },
  })
