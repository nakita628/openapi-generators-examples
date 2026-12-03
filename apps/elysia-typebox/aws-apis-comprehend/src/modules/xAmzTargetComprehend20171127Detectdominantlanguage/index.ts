import { Elysia } from 'elysia'
import {
  CustomerInputStringSchema,
  DetectDominantLanguageRequestSchema,
  DetectDominantLanguageResponseSchema,
  DominantLanguageSchema,
  FloatSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  ListOfDominantLanguagesSchema,
  StringSchema,
  TextSizeLimitExceededExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetComprehend20171127DetectdominantlanguageModel } from './model'

export const xAmzTargetComprehend20171127Detectdominantlanguage = new Elysia()
  .model({
    CustomerInputString: CustomerInputStringSchema,
    DetectDominantLanguageRequest: DetectDominantLanguageRequestSchema,
    DetectDominantLanguageResponse: DetectDominantLanguageResponseSchema,
    DominantLanguage: DominantLanguageSchema,
    Float: FloatSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListOfDominantLanguages: ListOfDominantLanguagesSchema,
    String: StringSchema,
    TextSizeLimitExceededException: TextSizeLimitExceededExceptionSchema,
  })
  .post('/#X-Amz-Target=Comprehend_20171127.DetectDominantLanguage', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetComprehend20171127DetectdominantlanguageModel.DetectDominantLanguageHeaders,
    body: 'DetectDominantLanguageRequest',
    response: {
      200: 'DetectDominantLanguageResponse',
      480: 'InvalidRequestException',
      481: 'TextSizeLimitExceededException',
      482: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Determines the dominant language of the input text. For a list of languages that Amazon Comprehend can detect, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/how-languages.html">Amazon Comprehend Supported Languages</a>. ',
      operationId: 'DetectDominantLanguage',
    },
  })
