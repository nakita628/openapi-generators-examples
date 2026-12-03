import { Elysia } from 'elysia'
import {
  BadRequestExceptionSchema,
  DateTimeSchema,
  InternalFailureExceptionSchema,
  LanguageCodeSchema,
  LimitExceededExceptionSchema,
  ListVocabularyFiltersRequestSchema,
  ListVocabularyFiltersResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  VocabularyFilterInfoSchema,
  VocabularyFilterNameSchema,
  VocabularyFiltersSchema,
} from '../../components/schemas'
import { XAmzTargetTranscribeListvocabularyfiltersModel } from './model'

export const xAmzTargetTranscribeListvocabularyfilters = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    DateTime: DateTimeSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    LanguageCode: LanguageCodeSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListVocabularyFiltersRequest: ListVocabularyFiltersRequestSchema,
    ListVocabularyFiltersResponse: ListVocabularyFiltersResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    VocabularyFilterInfo: VocabularyFilterInfoSchema,
    VocabularyFilterName: VocabularyFilterNameSchema,
    VocabularyFilters: VocabularyFiltersSchema,
  })
  .post('/#X-Amz-Target=Transcribe.ListVocabularyFilters', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetTranscribeListvocabularyfiltersModel.ListVocabularyFiltersQuery,
    headers: XAmzTargetTranscribeListvocabularyfiltersModel.ListVocabularyFiltersHeaders,
    body: 'ListVocabularyFiltersRequest',
    response: {
      200: 'ListVocabularyFiltersResponse',
      480: 'BadRequestException',
      481: 'LimitExceededException',
      482: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description:
        '<p>Provides a list of custom vocabulary filters that match the specified criteria. If no criteria are specified, all custom vocabularies are returned.</p> <p>To get detailed information about a specific custom vocabulary filter, use the operation.</p>',
      operationId: 'ListVocabularyFilters',
    },
  })
