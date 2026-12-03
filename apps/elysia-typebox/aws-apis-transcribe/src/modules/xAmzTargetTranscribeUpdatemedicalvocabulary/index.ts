import { Elysia } from 'elysia'
import {
  BadRequestExceptionSchema,
  ConflictExceptionSchema,
  DateTimeSchema,
  InternalFailureExceptionSchema,
  LanguageCodeSchema,
  LimitExceededExceptionSchema,
  NotFoundExceptionSchema,
  UpdateMedicalVocabularyRequestSchema,
  UpdateMedicalVocabularyResponseSchema,
  UriSchema,
  VocabularyNameSchema,
  VocabularyStateSchema,
} from '../../components/schemas'
import { XAmzTargetTranscribeUpdatemedicalvocabularyModel } from './model'

export const xAmzTargetTranscribeUpdatemedicalvocabulary = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    DateTime: DateTimeSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    LanguageCode: LanguageCodeSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    UpdateMedicalVocabularyRequest: UpdateMedicalVocabularyRequestSchema,
    UpdateMedicalVocabularyResponse: UpdateMedicalVocabularyResponseSchema,
    Uri: UriSchema,
    VocabularyName: VocabularyNameSchema,
    VocabularyState: VocabularyStateSchema,
  })
  .post('/#X-Amz-Target=Transcribe.UpdateMedicalVocabulary', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetTranscribeUpdatemedicalvocabularyModel.UpdateMedicalVocabularyHeaders,
    body: 'UpdateMedicalVocabularyRequest',
    response: {
      200: 'UpdateMedicalVocabularyResponse',
      480: 'BadRequestException',
      481: 'LimitExceededException',
      482: 'InternalFailureException',
      483: 'NotFoundException',
      484: 'ConflictException',
    },
    detail: {
      tags: [],
      description:
        'Updates an existing custom medical vocabulary with new values. This operation overwrites all existing information with your new values; you cannot append new terms onto an existing custom vocabulary.',
      operationId: 'UpdateMedicalVocabulary',
    },
  })
