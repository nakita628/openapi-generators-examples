import { Elysia } from 'elysia'
import {
  BatchDetectSentimentItemResultSchema,
  BatchDetectSentimentRequestSchema,
  BatchDetectSentimentResponseSchema,
  BatchItemErrorSchema,
  BatchItemErrorListSchema,
  BatchSizeLimitExceededExceptionSchema,
  CustomerInputStringSchema,
  CustomerInputStringListSchema,
  FloatSchema,
  IntegerSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  LanguageCodeSchema,
  ListOfDetectSentimentResultSchema,
  SentimentScoreSchema,
  SentimentTypeSchema,
  StringSchema,
  TextSizeLimitExceededExceptionSchema,
  UnsupportedLanguageExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetComprehend20171127BatchdetectsentimentModel } from './model'

export const xAmzTargetComprehend20171127Batchdetectsentiment = new Elysia()
  .model({
    BatchDetectSentimentItemResult: BatchDetectSentimentItemResultSchema,
    BatchDetectSentimentRequest: BatchDetectSentimentRequestSchema,
    BatchDetectSentimentResponse: BatchDetectSentimentResponseSchema,
    BatchItemError: BatchItemErrorSchema,
    BatchItemErrorList: BatchItemErrorListSchema,
    BatchSizeLimitExceededException: BatchSizeLimitExceededExceptionSchema,
    CustomerInputString: CustomerInputStringSchema,
    CustomerInputStringList: CustomerInputStringListSchema,
    Float: FloatSchema,
    Integer: IntegerSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LanguageCode: LanguageCodeSchema,
    ListOfDetectSentimentResult: ListOfDetectSentimentResultSchema,
    SentimentScore: SentimentScoreSchema,
    SentimentType: SentimentTypeSchema,
    String: StringSchema,
    TextSizeLimitExceededException: TextSizeLimitExceededExceptionSchema,
    UnsupportedLanguageException: UnsupportedLanguageExceptionSchema,
  })
  .post('/#X-Amz-Target=Comprehend_20171127.BatchDetectSentiment', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetComprehend20171127BatchdetectsentimentModel.BatchDetectSentimentHeaders,
    body: 'BatchDetectSentimentRequest',
    response: {
      200: 'BatchDetectSentimentResponse',
      480: 'InvalidRequestException',
      481: 'TextSizeLimitExceededException',
      482: 'UnsupportedLanguageException',
      483: 'BatchSizeLimitExceededException',
      484: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Inspects a batch of documents and returns an inference of the prevailing sentiment, <code>POSITIVE</code>, <code>NEUTRAL</code>, <code>MIXED</code>, or <code>NEGATIVE</code>, in each one.',
      operationId: 'BatchDetectSentiment',
    },
  })
