import { Elysia } from 'elysia'
import {
  BodySingFrameF0SingFrameF0PostSchema,
  FrameAudioQuerySchema,
  FramePhonemeSchema,
  HTTPValidationErrorSchema,
  NoteSchema,
  ScoreSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { SingFrameF0Model } from './model'

export const singFrameF0 = new Elysia()
  .model({
    BodySingFrameF0SingFrameF0Post: BodySingFrameF0SingFrameF0PostSchema,
    FrameAudioQuery: FrameAudioQuerySchema,
    FramePhoneme: FramePhonemeSchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    Note: NoteSchema,
    Score: ScoreSchema,
    ValidationError: ValidationErrorSchema,
  })
  .post('/sing_frame_f0', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: SingFrameF0Model.sing_frame_f0Query,
    body: 'BodySingFrameF0SingFrameF0Post',
    response: { 200: SingFrameF0Model.sing_frame_f0Response200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['クエリ編集'],
      summary:
        'AivisSpeech Engine ではサポートされていない API です (常に 501 Not Implemented を返します)',
      operationId: 'sing_frame_f0',
    },
  })
