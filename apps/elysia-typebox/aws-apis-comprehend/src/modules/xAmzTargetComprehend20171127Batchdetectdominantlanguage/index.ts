import { Elysia } from 'elysia'
import {
  BatchDetectDominantLanguageItemResultSchema,
  BatchDetectDominantLanguageRequestSchema,
  BatchDetectDominantLanguageResponseSchema,
  BatchItemErrorSchema,
  BatchItemErrorListSchema,
  BatchSizeLimitExceededExceptionSchema,
  CustomerInputStringSchema,
  CustomerInputStringListSchema,
  DominantLanguageSchema,
  FloatSchema,
  IntegerSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  ListOfDetectDominantLanguageResultSchema,
  ListOfDominantLanguagesSchema,
  StringSchema,
  TextSizeLimitExceededExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetComprehend20171127BatchdetectdominantlanguageModel } from './model'

export const xAmzTargetComprehend20171127Batchdetectdominantlanguage = new Elysia()
  .model({
    BatchDetectDominantLanguageItemResult: BatchDetectDominantLanguageItemResultSchema,
    BatchDetectDominantLanguageRequest: BatchDetectDominantLanguageRequestSchema,
    BatchDetectDominantLanguageResponse: BatchDetectDominantLanguageResponseSchema,
    BatchItemError: BatchItemErrorSchema,
    BatchItemErrorList: BatchItemErrorListSchema,
    BatchSizeLimitExceededException: BatchSizeLimitExceededExceptionSchema,
    CustomerInputString: CustomerInputStringSchema,
    CustomerInputStringList: CustomerInputStringListSchema,
    DominantLanguage: DominantLanguageSchema,
    Float: FloatSchema,
    Integer: IntegerSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListOfDetectDominantLanguageResult: ListOfDetectDominantLanguageResultSchema,
    ListOfDominantLanguages: ListOfDominantLanguagesSchema,
    String: StringSchema,
    TextSizeLimitExceededException: TextSizeLimitExceededExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=Comprehend_20171127.BatchDetectDominantLanguage',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetComprehend20171127BatchdetectdominantlanguageModel.BatchDetectDominantLanguageHeaders,
      body: 'BatchDetectDominantLanguageRequest',
      response: {
        200: 'BatchDetectDominantLanguageResponse',
        480: 'InvalidRequestException',
        481: 'TextSizeLimitExceededException',
        482: 'BatchSizeLimitExceededException',
        483: 'InternalServerException',
      },
      detail: {
        tags: [],
        description:
          'Determines the dominant language of the input text for a batch of documents. For a list of languages that Amazon Comprehend can detect, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/how-languages.html">Amazon Comprehend Supported Languages</a>. ',
        operationId: 'BatchDetectDominantLanguage',
      },
    },
  )
