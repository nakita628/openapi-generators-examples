import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  AudioTranscriptionBodySchema,
  GenericResponseSchema,
  HTTPValidationErrorSchema,
} from '../components'

export const audioHandler = new Hono().put(
  '/audio/transcribe',
  describeRoute({
    tags: ['Classification'],
    summary: 'Transcribe audio',
    description:
      '**Access:** Admin role required.\n\nTranscribes audio from a specific event.\n    Requires audio transcription to be enabled in the configuration. The event_id\n    must exist in the database. Returns a success message or an error if audio transcription is not enabled or the event_id is invalid.',
    operationId: 'transcribe_audio_audio_transcribe_put',
    responses: {
      '200': {
        description: 'Successful Response',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GenericResponseSchema)),
          },
        },
      },
      '422': {
        description: 'Validation Error',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
          },
        },
      },
    },
    security: [{ frigateAdminAuth: [] }],
  }),
  validator('json', Schema.toStandardSchemaV1(AudioTranscriptionBodySchema)),
  (c) => { throw new Error('Not implemented') },
)
