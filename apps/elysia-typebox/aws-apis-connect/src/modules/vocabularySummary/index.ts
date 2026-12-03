import { Elysia } from 'elysia'
import {
  ARNSchema,
  AccessDeniedExceptionSchema,
  InternalServiceExceptionSchema,
  InvalidRequestExceptionSchema,
  SearchVocabulariesResponseSchema,
  ThrottlingExceptionSchema,
  VocabularyFailureReasonSchema,
  VocabularyIdSchema,
  VocabularyLanguageCodeSchema,
  VocabularyLastModifiedTimeSchema,
  VocabularyNameSchema,
  VocabularyNextTokenSchema,
  VocabularyStateSchema,
  VocabularySummarySchema,
  VocabularySummaryListSchema,
} from '../../components/schemas'
import { VocabularySummaryModel } from './model'

export const vocabularySummary = new Elysia()
  .model({
    ARN: ARNSchema,
    AccessDeniedException: AccessDeniedExceptionSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    SearchVocabulariesResponse: SearchVocabulariesResponseSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    VocabularyFailureReason: VocabularyFailureReasonSchema,
    VocabularyId: VocabularyIdSchema,
    VocabularyLanguageCode: VocabularyLanguageCodeSchema,
    VocabularyLastModifiedTime: VocabularyLastModifiedTimeSchema,
    VocabularyName: VocabularyNameSchema,
    VocabularyNextToken: VocabularyNextTokenSchema,
    VocabularyState: VocabularyStateSchema,
    VocabularySummary: VocabularySummarySchema,
    VocabularySummaryList: VocabularySummaryListSchema,
  })
  .post('/vocabulary-summary/:InstanceId', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: VocabularySummaryModel.SearchVocabulariesParams,
    query: VocabularySummaryModel.SearchVocabulariesQuery,
    headers: VocabularySummaryModel.SearchVocabulariesHeaders,
    body: VocabularySummaryModel.SearchVocabulariesBody,
    response: {
      200: 'SearchVocabulariesResponse',
      480: 'InvalidRequestException',
      481: 'InternalServiceException',
      482: 'ThrottlingException',
      483: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        'Searches for vocabularies within a specific Amazon Connect instance using <code>State</code>, <code>NameStartsWith</code>, and <code>LanguageCode</code>.',
      operationId: 'SearchVocabularies',
    },
  })
