import { Elysia, t } from 'elysia'
import {
  BadRequestExceptionSchema,
  DeleteLanguageModelRequestSchema,
  InternalFailureExceptionSchema,
  LimitExceededExceptionSchema,
  ModelNameSchema,
} from '../../components/schemas'
import { XAmzTargetTranscribeDeletelanguagemodelModel } from './model'

export const xAmzTargetTranscribeDeletelanguagemodel = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    DeleteLanguageModelRequest: DeleteLanguageModelRequestSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ModelName: ModelNameSchema,
  })
  .post('/#X-Amz-Target=Transcribe.DeleteLanguageModel', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetTranscribeDeletelanguagemodelModel.DeleteLanguageModelHeaders,
    body: 'DeleteLanguageModelRequest',
    response: {
      200: t.Void(),
      480: 'BadRequestException',
      481: 'LimitExceededException',
      482: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description:
        'Deletes a custom language model. To use this operation, specify the name of the language model you want to delete using <code>ModelName</code>. custom language model names are case sensitive.',
      operationId: 'DeleteLanguageModel',
    },
  })
