import { Elysia } from 'elysia'
import {
  HTTPValidationErrorSchema,
  ParseKanaBadRequestSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { ValidateKanaModel } from './model'

export const validateKana = new Elysia()
  .model({
    HTTPValidationError: HTTPValidationErrorSchema,
    ParseKanaBadRequest: ParseKanaBadRequestSchema,
    ValidationError: ValidationErrorSchema,
  })
  .post('/validate_kana', ({ query }) => { throw new Error('Not implemented') }, {
    query: ValidateKanaModel.validate_kanaQuery,
    response: {
      200: ValidateKanaModel.validate_kanaResponse200,
      400: 'ParseKanaBadRequest',
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['クエリ作成'],
      summary: 'テキストが AquesTalk 風記法に従っているか判定する',
      description:
        'テキストが AquesTalk 風記法に従っているかどうかを判定します。従っていない場合はエラーが返ります。',
      operationId: 'validate_kana',
    },
  })
