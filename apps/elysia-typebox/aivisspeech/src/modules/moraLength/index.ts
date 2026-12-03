import { Elysia } from 'elysia'
import {
  AccentPhraseSchema,
  HTTPValidationErrorSchema,
  MoraSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { MoraLengthModel } from './model'

export const moraLength = new Elysia()
  .model({
    AccentPhrase: AccentPhraseSchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    Mora: MoraSchema,
    ValidationError: ValidationErrorSchema,
  })
  .post('/mora_length', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: MoraLengthModel.mora_lengthQuery,
    body: MoraLengthModel.mora_lengthBody,
    response: { 200: MoraLengthModel.mora_lengthResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['クエリ編集'],
      summary: 'アクセント句から音素長を得る (AivisSpeech Engine では常にダミーの値が返されます)',
      operationId: 'mora_length',
    },
  })
