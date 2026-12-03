import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DefaultVocabularySchema,
  DefaultVocabularyListSchema,
  InstanceIdSchema,
  InternalServiceExceptionSchema,
  InvalidRequestExceptionSchema,
  ListDefaultVocabulariesResponseSchema,
  ThrottlingExceptionSchema,
  VocabularyIdSchema,
  VocabularyLanguageCodeSchema,
  VocabularyNameSchema,
  VocabularyNextTokenSchema,
} from '../../components/schemas'
import { DefaultVocabularySummaryModel } from './model'

export const defaultVocabularySummary = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DefaultVocabulary: DefaultVocabularySchema,
    DefaultVocabularyList: DefaultVocabularyListSchema,
    InstanceId: InstanceIdSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListDefaultVocabulariesResponse: ListDefaultVocabulariesResponseSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    VocabularyId: VocabularyIdSchema,
    VocabularyLanguageCode: VocabularyLanguageCodeSchema,
    VocabularyName: VocabularyNameSchema,
    VocabularyNextToken: VocabularyNextTokenSchema,
  })
  .post('/default-vocabulary-summary/:InstanceId', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: DefaultVocabularySummaryModel.ListDefaultVocabulariesParams,
    query: DefaultVocabularySummaryModel.ListDefaultVocabulariesQuery,
    headers: DefaultVocabularySummaryModel.ListDefaultVocabulariesHeaders,
    body: DefaultVocabularySummaryModel.ListDefaultVocabulariesBody,
    response: {
      200: 'ListDefaultVocabulariesResponse',
      480: 'InvalidRequestException',
      481: 'InternalServiceException',
      482: 'ThrottlingException',
      483: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description: 'Lists the default vocabularies for the specified Amazon Connect instance.',
      operationId: 'ListDefaultVocabularies',
    },
  })
