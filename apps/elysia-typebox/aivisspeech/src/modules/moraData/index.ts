import { Elysia } from 'elysia'
import {
  AccentPhraseSchema,
  HTTPValidationErrorSchema,
  MoraSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { MoraDataModel } from './model'

export const moraData = new Elysia()
  .model({
    AccentPhrase: AccentPhraseSchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    Mora: MoraSchema,
    ValidationError: ValidationErrorSchema,
  })
  .post('/mora_data', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: MoraDataModel.mora_dataQuery,
    body: MoraDataModel.mora_dataBody,
    response: { 200: MoraDataModel.mora_dataResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['クエリ編集'],
      summary:
        'アクセント句から音高・音素長を得る (AivisSpeech Engine では常にダミーの値が返されます)',
      operationId: 'mora_data',
    },
  })
