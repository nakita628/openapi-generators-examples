import { Elysia } from 'elysia'
import {
  FrameAudioQuerySchema,
  FramePhonemeSchema,
  HTTPValidationErrorSchema,
  NoteSchema,
  ScoreSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { SingFrameAudioQueryModel } from './model'

export const singFrameAudioQuery = new Elysia()
  .model({
    FrameAudioQuery: FrameAudioQuerySchema,
    FramePhoneme: FramePhonemeSchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    Note: NoteSchema,
    Score: ScoreSchema,
    ValidationError: ValidationErrorSchema,
  })
  .post('/sing_frame_audio_query', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: SingFrameAudioQueryModel.sing_frame_audio_queryQuery,
    body: 'Score',
    response: { 200: 'FrameAudioQuery', 422: 'HTTPValidationError' },
    detail: {
      tags: ['クエリ作成'],
      summary:
        'AivisSpeech Engine ではサポートされていない API です (常に 501 Not Implemented を返します)',
      operationId: 'sing_frame_audio_query',
    },
  })
