import { Elysia, t } from 'elysia'
import {
  AccentPhraseSchema,
  AudioQuerySchema,
  HTTPValidationErrorSchema,
  MoraSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { CancellableSynthesisModel } from './model'

export const cancellableSynthesis = new Elysia()
  .model({
    AccentPhrase: AccentPhraseSchema,
    AudioQuery: AudioQuerySchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    Mora: MoraSchema,
    ValidationError: ValidationErrorSchema,
  })
  .post('/cancellable_synthesis', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: CancellableSynthesisModel.cancellable_synthesisQuery,
    body: 'AudioQuery',
    response: { 200: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['音声合成'],
      summary:
        'AivisSpeech Engine ではサポートされていない API です (常に 501 Not Implemented を返します)',
      operationId: 'cancellable_synthesis',
    },
  })
