import { Elysia } from 'elysia'
import {
  ErrorResponseSchema,
  ErrorResponseLegacyErrorSchema,
  ErrorResponseModernErrorSchema,
  ErrorResponseTextErrorSchema,
  SpeakV2AcceptedResponseSchema,
  SpeakV2RequestSchema,
} from '../../components/schemas'
import { V2Model } from './model'

export const v2 = new Elysia()
  .model({
    ErrorResponse: ErrorResponseSchema,
    ErrorResponseLegacyError: ErrorResponseLegacyErrorSchema,
    ErrorResponseModernError: ErrorResponseModernErrorSchema,
    ErrorResponseTextError: ErrorResponseTextErrorSchema,
    SpeakV2AcceptedResponse: SpeakV2AcceptedResponseSchema,
    SpeakV2Request: SpeakV2RequestSchema,
  })
  .post('/v2/speak', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V2Model.audio_generate_2Query,
    body: 'SpeakV2Request',
    response: { 200: 'SpeakV2AcceptedResponse', 400: 'ErrorResponse' },
    detail: {
      tags: ['audio'],
      summary: 'Flux Text to Speech (batch)',
      description:
        "Synthesize a complete block of text into a single audio response using Deepgram's Flux TTS batch (REST) API. Use this for pre-rendering fixed audio (IVR prompts, notifications, narration) where the whole text is known up front and you don't need incremental playback or interruption.",
      operationId: 'audio_generate_2',
      security: [{ ApiKeyAuth: [] }],
    },
  })
