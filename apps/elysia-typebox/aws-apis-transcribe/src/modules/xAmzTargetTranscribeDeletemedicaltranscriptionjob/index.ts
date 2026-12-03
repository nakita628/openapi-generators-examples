import { Elysia, t } from 'elysia'
import {
  BadRequestExceptionSchema,
  DeleteMedicalTranscriptionJobRequestSchema,
  InternalFailureExceptionSchema,
  LimitExceededExceptionSchema,
  TranscriptionJobNameSchema,
} from '../../components/schemas'
import { XAmzTargetTranscribeDeletemedicaltranscriptionjobModel } from './model'

export const xAmzTargetTranscribeDeletemedicaltranscriptionjob = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    DeleteMedicalTranscriptionJobRequest: DeleteMedicalTranscriptionJobRequestSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    TranscriptionJobName: TranscriptionJobNameSchema,
  })
  .post('/#X-Amz-Target=Transcribe.DeleteMedicalTranscriptionJob', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetTranscribeDeletemedicaltranscriptionjobModel.DeleteMedicalTranscriptionJobHeaders,
    body: 'DeleteMedicalTranscriptionJobRequest',
    response: {
      200: t.Void(),
      480: 'LimitExceededException',
      481: 'BadRequestException',
      482: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description:
        'Deletes a medical transcription job. To use this operation, specify the name of the job you want to delete using <code>MedicalTranscriptionJobName</code>. Job names are case sensitive.',
      operationId: 'DeleteMedicalTranscriptionJob',
    },
  })
