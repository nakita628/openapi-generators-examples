import { Elysia } from 'elysia'
import {
  BadRequestExceptionSchema,
  DateTimeSchema,
  InternalFailureExceptionSchema,
  LanguageCodeSchema,
  LimitExceededExceptionSchema,
  ListMedicalVocabulariesRequestSchema,
  ListMedicalVocabulariesResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  VocabulariesSchema,
  VocabularyInfoSchema,
  VocabularyNameSchema,
  VocabularyStateSchema,
} from '../../components/schemas'
import { XAmzTargetTranscribeListmedicalvocabulariesModel } from './model'

export const xAmzTargetTranscribeListmedicalvocabularies = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    DateTime: DateTimeSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    LanguageCode: LanguageCodeSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListMedicalVocabulariesRequest: ListMedicalVocabulariesRequestSchema,
    ListMedicalVocabulariesResponse: ListMedicalVocabulariesResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    Vocabularies: VocabulariesSchema,
    VocabularyInfo: VocabularyInfoSchema,
    VocabularyName: VocabularyNameSchema,
    VocabularyState: VocabularyStateSchema,
  })
  .post('/#X-Amz-Target=Transcribe.ListMedicalVocabularies', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetTranscribeListmedicalvocabulariesModel.ListMedicalVocabulariesQuery,
    headers: XAmzTargetTranscribeListmedicalvocabulariesModel.ListMedicalVocabulariesHeaders,
    body: 'ListMedicalVocabulariesRequest',
    response: {
      200: 'ListMedicalVocabulariesResponse',
      480: 'BadRequestException',
      481: 'LimitExceededException',
      482: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description:
        '<p>Provides a list of custom medical vocabularies that match the specified criteria. If no criteria are specified, all custom medical vocabularies are returned.</p> <p>To get detailed information about a specific custom medical vocabulary, use the operation.</p>',
      operationId: 'ListMedicalVocabularies',
    },
  })
