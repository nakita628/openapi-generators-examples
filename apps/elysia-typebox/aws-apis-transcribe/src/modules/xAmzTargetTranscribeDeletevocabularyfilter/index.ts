import { Elysia, t } from 'elysia'
import {
  BadRequestExceptionSchema,
  DeleteVocabularyFilterRequestSchema,
  InternalFailureExceptionSchema,
  LimitExceededExceptionSchema,
  NotFoundExceptionSchema,
  VocabularyFilterNameSchema,
} from '../../components/schemas'
import { XAmzTargetTranscribeDeletevocabularyfilterModel } from './model'

export const xAmzTargetTranscribeDeletevocabularyfilter = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    DeleteVocabularyFilterRequest: DeleteVocabularyFilterRequestSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    VocabularyFilterName: VocabularyFilterNameSchema,
  })
  .post('/#X-Amz-Target=Transcribe.DeleteVocabularyFilter', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetTranscribeDeletevocabularyfilterModel.DeleteVocabularyFilterHeaders,
    body: 'DeleteVocabularyFilterRequest',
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
        'Deletes a custom vocabulary filter. To use this operation, specify the name of the custom vocabulary filter you want to delete using <code>VocabularyFilterName</code>. Custom vocabulary filter names are case sensitive.',
      operationId: 'DeleteVocabularyFilter',
    },
  })
