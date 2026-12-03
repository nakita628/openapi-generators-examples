import { Elysia } from 'elysia'
import {
  AccentPhraseSchema,
  HTTPValidationErrorSchema,
  MoraSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { MoraPitchModel } from './model'

export const moraPitch = new Elysia()
  .model({
    AccentPhrase: AccentPhraseSchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    Mora: MoraSchema,
    ValidationError: ValidationErrorSchema,
  })
  .post('/mora_pitch', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: MoraPitchModel.mora_pitchQuery,
    body: MoraPitchModel.mora_pitchBody,
    response: { 200: MoraPitchModel.mora_pitchResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['クエリ編集'],
      summary: 'アクセント句から音高を得る (AivisSpeech Engine では常にダミーの値が返されます)',
      operationId: 'mora_pitch',
    },
  })
