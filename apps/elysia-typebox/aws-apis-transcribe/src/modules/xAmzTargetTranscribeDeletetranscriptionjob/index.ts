import { Elysia, t } from 'elysia'
import {
  BadRequestExceptionSchema,
  DeleteTranscriptionJobRequestSchema,
  InternalFailureExceptionSchema,
  LimitExceededExceptionSchema,
  TranscriptionJobNameSchema,
} from '../../components/schemas'
import { XAmzTargetTranscribeDeletetranscriptionjobModel } from './model'

export const xAmzTargetTranscribeDeletetranscriptionjob = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    DeleteTranscriptionJobRequest: DeleteTranscriptionJobRequestSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    TranscriptionJobName: TranscriptionJobNameSchema,
  })
  .post('/#X-Amz-Target=Transcribe.DeleteTranscriptionJob', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetTranscribeDeletetranscriptionjobModel.DeleteTranscriptionJobHeaders,
    body: 'DeleteTranscriptionJobRequest',
    response: {
      200: t.Void(),
      480: 'LimitExceededException',
      481: 'BadRequestException',
      482: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description:
        'Deletes a transcription job. To use this operation, specify the name of the job you want to delete using <code>TranscriptionJobName</code>. Job names are case sensitive.',
      operationId: 'DeleteTranscriptionJob',
    },
  })
