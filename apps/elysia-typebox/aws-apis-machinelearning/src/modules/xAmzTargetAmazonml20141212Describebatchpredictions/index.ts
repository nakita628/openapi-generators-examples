import { Elysia } from 'elysia'
import {
  AwsUserArnSchema,
  BatchPredictionSchema,
  BatchPredictionFilterVariableSchema,
  BatchPredictionsSchema,
  ComparatorValueSchema,
  DescribeBatchPredictionsInputSchema,
  DescribeBatchPredictionsOutputSchema,
  EntityIdSchema,
  EntityNameSchema,
  EntityStatusSchema,
  EpochTimeSchema,
  InternalServerExceptionSchema,
  InvalidInputExceptionSchema,
  LongTypeSchema,
  MessageSchema,
  PageLimitSchema,
  S3UrlSchema,
  SortOrderSchema,
  StringTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonml20141212DescribebatchpredictionsModel } from './model'

export const xAmzTargetAmazonml20141212Describebatchpredictions = new Elysia()
  .model({
    AwsUserArn: AwsUserArnSchema,
    BatchPrediction: BatchPredictionSchema,
    BatchPredictionFilterVariable: BatchPredictionFilterVariableSchema,
    BatchPredictions: BatchPredictionsSchema,
    ComparatorValue: ComparatorValueSchema,
    DescribeBatchPredictionsInput: DescribeBatchPredictionsInputSchema,
    DescribeBatchPredictionsOutput: DescribeBatchPredictionsOutputSchema,
    EntityId: EntityIdSchema,
    EntityName: EntityNameSchema,
    EntityStatus: EntityStatusSchema,
    EpochTime: EpochTimeSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    LongType: LongTypeSchema,
    Message: MessageSchema,
    PageLimit: PageLimitSchema,
    S3Url: S3UrlSchema,
    SortOrder: SortOrderSchema,
    StringType: StringTypeSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonML_20141212.DescribeBatchPredictions',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetAmazonml20141212DescribebatchpredictionsModel.DescribeBatchPredictionsQuery,
      headers:
        XAmzTargetAmazonml20141212DescribebatchpredictionsModel.DescribeBatchPredictionsHeaders,
      body: 'DescribeBatchPredictionsInput',
      response: {
        200: 'DescribeBatchPredictionsOutput',
        480: 'InvalidInputException',
        481: 'InternalServerException',
      },
      detail: {
        tags: [],
        description:
          'Returns a list of <code>BatchPrediction</code> operations that match the search criteria in the request.',
        operationId: 'DescribeBatchPredictions',
      },
    },
  )
