import { Elysia, t } from 'elysia'
import {
  BadRequestExceptionSchema,
  DeleteMedicalVocabularyRequestSchema,
  InternalFailureExceptionSchema,
  LimitExceededExceptionSchema,
  NotFoundExceptionSchema,
  VocabularyNameSchema,
} from '../../components/schemas'
import { XAmzTargetTranscribeDeletemedicalvocabularyModel } from './model'

export const xAmzTargetTranscribeDeletemedicalvocabulary = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    DeleteMedicalVocabularyRequest: DeleteMedicalVocabularyRequestSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    VocabularyName: VocabularyNameSchema,
  })
  .post('/#X-Amz-Target=Transcribe.DeleteMedicalVocabulary', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetTranscribeDeletemedicalvocabularyModel.DeleteMedicalVocabularyHeaders,
    body: 'DeleteMedicalVocabularyRequest',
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
        'Deletes a custom medical vocabulary. To use this operation, specify the name of the custom vocabulary you want to delete using <code>VocabularyName</code>. Custom vocabulary names are case sensitive.',
      operationId: 'DeleteMedicalVocabulary',
    },
  })
