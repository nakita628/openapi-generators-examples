import { Elysia, t } from 'elysia'
import {
  AccentPhraseSchema,
  AudioQuerySchema,
  HTTPValidationErrorSchema,
  MoraSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { SynthesisModel } from './model'

export const synthesis = new Elysia()
  .model({
    AccentPhrase: AccentPhraseSchema,
    AudioQuery: AudioQuerySchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    Mora: MoraSchema,
    ValidationError: ValidationErrorSchema,
  })
  .post('/synthesis', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: SynthesisModel.synthesisQuery,
    body: 'AudioQuery',
    response: { 200: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['音声合成'],
      summary: '音声合成する',
      description: '指定されたスタイル ID に紐づく音声合成モデルを用いて音声合成を行います。',
      operationId: 'synthesis',
    },
  })
