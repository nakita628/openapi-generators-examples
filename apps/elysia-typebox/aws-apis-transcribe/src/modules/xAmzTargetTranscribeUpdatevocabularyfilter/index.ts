import { Elysia } from 'elysia'
import {
  BadRequestExceptionSchema,
  DataAccessRoleArnSchema,
  DateTimeSchema,
  InternalFailureExceptionSchema,
  LanguageCodeSchema,
  LimitExceededExceptionSchema,
  NotFoundExceptionSchema,
  UpdateVocabularyFilterRequestSchema,
  UpdateVocabularyFilterResponseSchema,
  UriSchema,
  VocabularyFilterNameSchema,
  WordSchema,
  WordsSchema,
} from '../../components/schemas'
import { XAmzTargetTranscribeUpdatevocabularyfilterModel } from './model'

export const xAmzTargetTranscribeUpdatevocabularyfilter = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    DataAccessRoleArn: DataAccessRoleArnSchema,
    DateTime: DateTimeSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    LanguageCode: LanguageCodeSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    UpdateVocabularyFilterRequest: UpdateVocabularyFilterRequestSchema,
    UpdateVocabularyFilterResponse: UpdateVocabularyFilterResponseSchema,
    Uri: UriSchema,
    VocabularyFilterName: VocabularyFilterNameSchema,
    Word: WordSchema,
    Words: WordsSchema,
  })
  .post('/#X-Amz-Target=Transcribe.UpdateVocabularyFilter', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetTranscribeUpdatevocabularyfilterModel.UpdateVocabularyFilterHeaders,
    body: 'UpdateVocabularyFilterRequest',
    response: {
      200: 'UpdateVocabularyFilterResponse',
      480: 'BadRequestException',
      481: 'LimitExceededException',
      482: 'InternalFailureException',
      483: 'NotFoundException',
    },
    detail: {
      tags: [],
      description:
        'Updates an existing custom vocabulary filter with a new list of words. The new list you provide overwrites all previous entries; you cannot append new terms onto an existing custom vocabulary filter.',
      operationId: 'UpdateVocabularyFilter',
    },
  })
