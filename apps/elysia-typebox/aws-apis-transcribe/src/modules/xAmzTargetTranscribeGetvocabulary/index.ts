import { Elysia } from 'elysia'
import {
  BadRequestExceptionSchema,
  DateTimeSchema,
  FailureReasonSchema,
  GetVocabularyRequestSchema,
  GetVocabularyResponseSchema,
  InternalFailureExceptionSchema,
  LanguageCodeSchema,
  LimitExceededExceptionSchema,
  NotFoundExceptionSchema,
  UriSchema,
  VocabularyNameSchema,
  VocabularyStateSchema,
} from '../../components/schemas'
import { XAmzTargetTranscribeGetvocabularyModel } from './model'

export const xAmzTargetTranscribeGetvocabulary = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    DateTime: DateTimeSchema,
    FailureReason: FailureReasonSchema,
    GetVocabularyRequest: GetVocabularyRequestSchema,
    GetVocabularyResponse: GetVocabularyResponseSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    LanguageCode: LanguageCodeSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    Uri: UriSchema,
    VocabularyName: VocabularyNameSchema,
    VocabularyState: VocabularyStateSchema,
  })
  .post('/#X-Amz-Target=Transcribe.GetVocabulary', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetTranscribeGetvocabularyModel.GetVocabularyHeaders,
    body: 'GetVocabularyRequest',
    response: {
      200: 'GetVocabularyResponse',
      480: 'NotFoundException',
      481: 'LimitExceededException',
      482: 'InternalFailureException',
      483: 'BadRequestException',
    },
    detail: {
      tags: [],
      description:
        '<p>Provides information about the specified custom vocabulary.</p> <p>To view the status of the specified custom vocabulary, check the <code>VocabularyState</code> field. If the status is <code>READY</code>, your custom vocabulary is available to use. If the status is <code>FAILED</code>, <code>FailureReason</code> provides details on why your custom vocabulary failed.</p> <p>To get a list of your custom vocabularies, use the operation.</p>',
      operationId: 'GetVocabulary',
    },
  })
