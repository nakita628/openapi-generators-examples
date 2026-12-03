import { Elysia } from 'elysia'
import {
  CustomerInputStringSchema,
  DetectSentimentRequestSchema,
  DetectSentimentResponseSchema,
  FloatSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  LanguageCodeSchema,
  SentimentScoreSchema,
  SentimentTypeSchema,
  TextSizeLimitExceededExceptionSchema,
  UnsupportedLanguageExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetComprehend20171127DetectsentimentModel } from './model'

export const xAmzTargetComprehend20171127Detectsentiment = new Elysia()
  .model({
    CustomerInputString: CustomerInputStringSchema,
    DetectSentimentRequest: DetectSentimentRequestSchema,
    DetectSentimentResponse: DetectSentimentResponseSchema,
    Float: FloatSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LanguageCode: LanguageCodeSchema,
    SentimentScore: SentimentScoreSchema,
    SentimentType: SentimentTypeSchema,
    TextSizeLimitExceededException: TextSizeLimitExceededExceptionSchema,
    UnsupportedLanguageException: UnsupportedLanguageExceptionSchema,
  })
  .post('/#X-Amz-Target=Comprehend_20171127.DetectSentiment', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetComprehend20171127DetectsentimentModel.DetectSentimentHeaders,
    body: 'DetectSentimentRequest',
    response: {
      200: 'DetectSentimentResponse',
      480: 'InvalidRequestException',
      481: 'TextSizeLimitExceededException',
      482: 'UnsupportedLanguageException',
      483: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Inspects text and returns an inference of the prevailing sentiment (<code>POSITIVE</code>, <code>NEUTRAL</code>, <code>MIXED</code>, or <code>NEGATIVE</code>). ',
      operationId: 'DetectSentiment',
    },
  })
