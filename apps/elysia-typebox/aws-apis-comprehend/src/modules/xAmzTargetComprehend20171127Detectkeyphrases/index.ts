import { Elysia } from 'elysia'
import {
  CustomerInputStringSchema,
  DetectKeyPhrasesRequestSchema,
  DetectKeyPhrasesResponseSchema,
  FloatSchema,
  IntegerSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  KeyPhraseSchema,
  LanguageCodeSchema,
  ListOfKeyPhrasesSchema,
  StringSchema,
  TextSizeLimitExceededExceptionSchema,
  UnsupportedLanguageExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetComprehend20171127DetectkeyphrasesModel } from './model'

export const xAmzTargetComprehend20171127Detectkeyphrases = new Elysia()
  .model({
    CustomerInputString: CustomerInputStringSchema,
    DetectKeyPhrasesRequest: DetectKeyPhrasesRequestSchema,
    DetectKeyPhrasesResponse: DetectKeyPhrasesResponseSchema,
    Float: FloatSchema,
    Integer: IntegerSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    KeyPhrase: KeyPhraseSchema,
    LanguageCode: LanguageCodeSchema,
    ListOfKeyPhrases: ListOfKeyPhrasesSchema,
    String: StringSchema,
    TextSizeLimitExceededException: TextSizeLimitExceededExceptionSchema,
    UnsupportedLanguageException: UnsupportedLanguageExceptionSchema,
  })
  .post('/#X-Amz-Target=Comprehend_20171127.DetectKeyPhrases', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetComprehend20171127DetectkeyphrasesModel.DetectKeyPhrasesHeaders,
    body: 'DetectKeyPhrasesRequest',
    response: {
      200: 'DetectKeyPhrasesResponse',
      480: 'InvalidRequestException',
      481: 'TextSizeLimitExceededException',
      482: 'UnsupportedLanguageException',
      483: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Detects the key noun phrases found in the text. ',
      operationId: 'DetectKeyPhrases',
    },
  })
