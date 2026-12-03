import { Elysia } from 'elysia'
import {
  BadRequestExceptionSchema,
  DateTimeSchema,
  FailureReasonSchema,
  GetMedicalVocabularyRequestSchema,
  GetMedicalVocabularyResponseSchema,
  InternalFailureExceptionSchema,
  LanguageCodeSchema,
  LimitExceededExceptionSchema,
  NotFoundExceptionSchema,
  UriSchema,
  VocabularyNameSchema,
  VocabularyStateSchema,
} from '../../components/schemas'
import { XAmzTargetTranscribeGetmedicalvocabularyModel } from './model'

export const xAmzTargetTranscribeGetmedicalvocabulary = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    DateTime: DateTimeSchema,
    FailureReason: FailureReasonSchema,
    GetMedicalVocabularyRequest: GetMedicalVocabularyRequestSchema,
    GetMedicalVocabularyResponse: GetMedicalVocabularyResponseSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    LanguageCode: LanguageCodeSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    Uri: UriSchema,
    VocabularyName: VocabularyNameSchema,
    VocabularyState: VocabularyStateSchema,
  })
  .post('/#X-Amz-Target=Transcribe.GetMedicalVocabulary', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetTranscribeGetmedicalvocabularyModel.GetMedicalVocabularyHeaders,
    body: 'GetMedicalVocabularyRequest',
    response: {
      200: 'GetMedicalVocabularyResponse',
      480: 'NotFoundException',
      481: 'LimitExceededException',
      482: 'InternalFailureException',
      483: 'BadRequestException',
    },
    detail: {
      tags: [],
      description:
        '<p>Provides information about the specified custom medical vocabulary.</p> <p>To view the status of the specified custom medical vocabulary, check the <code>VocabularyState</code> field. If the status is <code>READY</code>, your custom vocabulary is available to use. If the status is <code>FAILED</code>, <code>FailureReason</code> provides details on why your vocabulary failed.</p> <p>To get a list of your custom medical vocabularies, use the operation.</p>',
      operationId: 'GetMedicalVocabulary',
    },
  })
