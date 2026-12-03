import { Elysia, t } from 'elysia'
import {
  FrameAudioQuerySchema,
  FramePhonemeSchema,
  HTTPValidationErrorSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { FrameSynthesisModel } from './model'

export const frameSynthesis = new Elysia()
  .model({
    FrameAudioQuery: FrameAudioQuerySchema,
    FramePhoneme: FramePhonemeSchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    ValidationError: ValidationErrorSchema,
  })
  .post('/frame_synthesis', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: FrameSynthesisModel.frame_synthesisQuery,
    body: 'FrameAudioQuery',
    response: { 200: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['音声合成'],
      summary:
        'AivisSpeech Engine ではサポートされていない API です (常に 501 Not Implemented を返します)',
      operationId: 'frame_synthesis',
    },
  })
