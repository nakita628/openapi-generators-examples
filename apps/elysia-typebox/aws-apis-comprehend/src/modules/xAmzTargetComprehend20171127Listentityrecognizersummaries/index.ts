import { Elysia } from 'elysia'
import {
  ComprehendArnNameSchema,
  EntityRecognizerSummariesListSchema,
  EntityRecognizerSummarySchema,
  IntegerSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  ListEntityRecognizerSummariesRequestSchema,
  ListEntityRecognizerSummariesResponseSchema,
  MaxResultsIntegerSchema,
  ModelStatusSchema,
  StringSchema,
  TimestampSchema,
  TooManyRequestsExceptionSchema,
  VersionNameSchema,
} from '../../components/schemas'
import { XAmzTargetComprehend20171127ListentityrecognizersummariesModel } from './model'

export const xAmzTargetComprehend20171127Listentityrecognizersummaries = new Elysia()
  .model({
    ComprehendArnName: ComprehendArnNameSchema,
    EntityRecognizerSummariesList: EntityRecognizerSummariesListSchema,
    EntityRecognizerSummary: EntityRecognizerSummarySchema,
    Integer: IntegerSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListEntityRecognizerSummariesRequest: ListEntityRecognizerSummariesRequestSchema,
    ListEntityRecognizerSummariesResponse: ListEntityRecognizerSummariesResponseSchema,
    MaxResultsInteger: MaxResultsIntegerSchema,
    ModelStatus: ModelStatusSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    VersionName: VersionNameSchema,
  })
  .post(
    '/#X-Amz-Target=Comprehend_20171127.ListEntityRecognizerSummaries',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetComprehend20171127ListentityrecognizersummariesModel.ListEntityRecognizerSummariesQuery,
      headers:
        XAmzTargetComprehend20171127ListentityrecognizersummariesModel.ListEntityRecognizerSummariesHeaders,
      body: 'ListEntityRecognizerSummariesRequest',
      response: {
        200: 'ListEntityRecognizerSummariesResponse',
        480: 'InvalidRequestException',
        481: 'TooManyRequestsException',
        482: 'InternalServerException',
      },
      detail: {
        tags: [],
        description: 'Gets a list of summaries for the entity recognizers that you have created.',
        operationId: 'ListEntityRecognizerSummaries',
      },
    },
  )
