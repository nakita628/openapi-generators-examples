import { Elysia, t } from 'elysia'
import {
  BadRequestExceptionSchema,
  DeleteVocabularyRequestSchema,
  InternalFailureExceptionSchema,
  LimitExceededExceptionSchema,
  NotFoundExceptionSchema,
  VocabularyNameSchema,
} from '../../components/schemas'
import { XAmzTargetTranscribeDeletevocabularyModel } from './model'

export const xAmzTargetTranscribeDeletevocabulary = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    DeleteVocabularyRequest: DeleteVocabularyRequestSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    VocabularyName: VocabularyNameSchema,
  })
  .post('/#X-Amz-Target=Transcribe.DeleteVocabulary', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetTranscribeDeletevocabularyModel.DeleteVocabularyHeaders,
    body: 'DeleteVocabularyRequest',
    response: {
      200: t.Void(),
      480: 'NotFoundException',
      481: 'LimitExceededException',
      482: 'BadRequestException',
      483: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description:
        'Deletes a custom vocabulary. To use this operation, specify the name of the custom vocabulary you want to delete using <code>VocabularyName</code>. Custom vocabulary names are case sensitive.',
      operationId: 'DeleteVocabulary',
    },
  })
