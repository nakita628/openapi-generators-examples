import { Elysia } from 'elysia'
import {
  BadRequestExceptionSchema,
  DateTimeSchema,
  GetVocabularyFilterRequestSchema,
  GetVocabularyFilterResponseSchema,
  InternalFailureExceptionSchema,
  LanguageCodeSchema,
  LimitExceededExceptionSchema,
  NotFoundExceptionSchema,
  UriSchema,
  VocabularyFilterNameSchema,
} from '../../components/schemas'
import { XAmzTargetTranscribeGetvocabularyfilterModel } from './model'

export const xAmzTargetTranscribeGetvocabularyfilter = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    DateTime: DateTimeSchema,
    GetVocabularyFilterRequest: GetVocabularyFilterRequestSchema,
    GetVocabularyFilterResponse: GetVocabularyFilterResponseSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    LanguageCode: LanguageCodeSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    Uri: UriSchema,
    VocabularyFilterName: VocabularyFilterNameSchema,
  })
  .post('/#X-Amz-Target=Transcribe.GetVocabularyFilter', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetTranscribeGetvocabularyfilterModel.GetVocabularyFilterHeaders,
    body: 'GetVocabularyFilterRequest',
    response: {
      200: 'GetVocabularyFilterResponse',
      480: 'NotFoundException',
      481: 'LimitExceededException',
      482: 'InternalFailureException',
      483: 'BadRequestException',
    },
    detail: {
      tags: [],
      description:
        '<p>Provides information about the specified custom vocabulary filter.</p> <p>To get a list of your custom vocabulary filters, use the operation.</p>',
      operationId: 'GetVocabularyFilter',
    },
  })
