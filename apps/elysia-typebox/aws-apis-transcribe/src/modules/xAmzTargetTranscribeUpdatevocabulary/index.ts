import { Elysia } from 'elysia'
import {
  BadRequestExceptionSchema,
  ConflictExceptionSchema,
  DataAccessRoleArnSchema,
  DateTimeSchema,
  InternalFailureExceptionSchema,
  LanguageCodeSchema,
  LimitExceededExceptionSchema,
  NotFoundExceptionSchema,
  PhraseSchema,
  PhrasesSchema,
  UpdateVocabularyRequestSchema,
  UpdateVocabularyResponseSchema,
  UriSchema,
  VocabularyNameSchema,
  VocabularyStateSchema,
} from '../../components/schemas'
import { XAmzTargetTranscribeUpdatevocabularyModel } from './model'

export const xAmzTargetTranscribeUpdatevocabulary = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    DataAccessRoleArn: DataAccessRoleArnSchema,
    DateTime: DateTimeSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    LanguageCode: LanguageCodeSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    Phrase: PhraseSchema,
    Phrases: PhrasesSchema,
    UpdateVocabularyRequest: UpdateVocabularyRequestSchema,
    UpdateVocabularyResponse: UpdateVocabularyResponseSchema,
    Uri: UriSchema,
    VocabularyName: VocabularyNameSchema,
    VocabularyState: VocabularyStateSchema,
  })
  .post('/#X-Amz-Target=Transcribe.UpdateVocabulary', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetTranscribeUpdatevocabularyModel.UpdateVocabularyHeaders,
    body: 'UpdateVocabularyRequest',
    response: {
      200: 'UpdateVocabularyResponse',
      480: 'BadRequestException',
      481: 'LimitExceededException',
      482: 'InternalFailureException',
      483: 'NotFoundException',
      484: 'ConflictException',
    },
    detail: {
      tags: [],
      description:
        'Updates an existing custom vocabulary with new values. This operation overwrites all existing information with your new values; you cannot append new terms onto an existing custom vocabulary.',
      operationId: 'UpdateVocabulary',
    },
  })
