import { Elysia } from 'elysia'
import {
  BatchDetectKeyPhrasesItemResultSchema,
  BatchDetectKeyPhrasesRequestSchema,
  BatchDetectKeyPhrasesResponseSchema,
  BatchItemErrorSchema,
  BatchItemErrorListSchema,
  BatchSizeLimitExceededExceptionSchema,
  CustomerInputStringSchema,
  CustomerInputStringListSchema,
  FloatSchema,
  IntegerSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  KeyPhraseSchema,
  LanguageCodeSchema,
  ListOfDetectKeyPhrasesResultSchema,
  ListOfKeyPhrasesSchema,
  StringSchema,
  TextSizeLimitExceededExceptionSchema,
  UnsupportedLanguageExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetComprehend20171127BatchdetectkeyphrasesModel } from './model'

export const xAmzTargetComprehend20171127Batchdetectkeyphrases = new Elysia()
  .model({
    BatchDetectKeyPhrasesItemResult: BatchDetectKeyPhrasesItemResultSchema,
    BatchDetectKeyPhrasesRequest: BatchDetectKeyPhrasesRequestSchema,
    BatchDetectKeyPhrasesResponse: BatchDetectKeyPhrasesResponseSchema,
    BatchItemError: BatchItemErrorSchema,
    BatchItemErrorList: BatchItemErrorListSchema,
    BatchSizeLimitExceededException: BatchSizeLimitExceededExceptionSchema,
    CustomerInputString: CustomerInputStringSchema,
    CustomerInputStringList: CustomerInputStringListSchema,
    Float: FloatSchema,
    Integer: IntegerSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    KeyPhrase: KeyPhraseSchema,
    LanguageCode: LanguageCodeSchema,
    ListOfDetectKeyPhrasesResult: ListOfDetectKeyPhrasesResultSchema,
    ListOfKeyPhrases: ListOfKeyPhrasesSchema,
    String: StringSchema,
    TextSizeLimitExceededException: TextSizeLimitExceededExceptionSchema,
    UnsupportedLanguageException: UnsupportedLanguageExceptionSchema,
  })
  .post('/#X-Amz-Target=Comprehend_20171127.BatchDetectKeyPhrases', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetComprehend20171127BatchdetectkeyphrasesModel.BatchDetectKeyPhrasesHeaders,
    body: 'BatchDetectKeyPhrasesRequest',
    response: {
      200: 'BatchDetectKeyPhrasesResponse',
      480: 'InvalidRequestException',
      481: 'TextSizeLimitExceededException',
      482: 'UnsupportedLanguageException',
      483: 'BatchSizeLimitExceededException',
      484: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Detects the key noun phrases found in a batch of documents.',
      operationId: 'BatchDetectKeyPhrases',
    },
  })
