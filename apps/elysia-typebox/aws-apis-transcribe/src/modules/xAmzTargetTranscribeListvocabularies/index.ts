import { Elysia } from 'elysia'
import {
  BadRequestExceptionSchema,
  DateTimeSchema,
  InternalFailureExceptionSchema,
  LanguageCodeSchema,
  LimitExceededExceptionSchema,
  ListVocabulariesRequestSchema,
  ListVocabulariesResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  VocabulariesSchema,
  VocabularyInfoSchema,
  VocabularyNameSchema,
  VocabularyStateSchema,
} from '../../components/schemas'
import { XAmzTargetTranscribeListvocabulariesModel } from './model'

export const xAmzTargetTranscribeListvocabularies = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    DateTime: DateTimeSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    LanguageCode: LanguageCodeSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListVocabulariesRequest: ListVocabulariesRequestSchema,
    ListVocabulariesResponse: ListVocabulariesResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    Vocabularies: VocabulariesSchema,
    VocabularyInfo: VocabularyInfoSchema,
    VocabularyName: VocabularyNameSchema,
    VocabularyState: VocabularyStateSchema,
  })
  .post('/#X-Amz-Target=Transcribe.ListVocabularies', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetTranscribeListvocabulariesModel.ListVocabulariesQuery,
    headers: XAmzTargetTranscribeListvocabulariesModel.ListVocabulariesHeaders,
    body: 'ListVocabulariesRequest',
    response: {
      200: 'ListVocabulariesResponse',
      480: 'BadRequestException',
      481: 'LimitExceededException',
      482: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description:
        '<p>Provides a list of custom vocabularies that match the specified criteria. If no criteria are specified, all custom vocabularies are returned.</p> <p>To get detailed information about a specific custom vocabulary, use the operation.</p>',
      operationId: 'ListVocabularies',
    },
  })
