import { Elysia } from 'elysia'
import {
  AudioTranscriptionBodySchema,
  GenericResponseSchema,
  HTTPValidationErrorSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { AudioModel } from './model'

export const audio = new Elysia()
  .model({
    AudioTranscriptionBody: AudioTranscriptionBodySchema,
    GenericResponse: GenericResponseSchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    ValidationError: ValidationErrorSchema,
  })
  .put('/audio/transcribe', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AudioTranscriptionBody',
    response: { 200: 'GenericResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Classification'],
      summary: 'Transcribe audio',
      description:
        '**Access:** Admin role required.\n\nTranscribes audio from a specific event.\n    Requires audio transcription to be enabled in the configuration. The event_id\n    must exist in the database. Returns a success message or an error if audio transcription is not enabled or the event_id is invalid.',
      operationId: 'transcribe_audio_audio_transcribe_put',
      security: [{ frigateAdminAuth: [] }],
    },
  })
