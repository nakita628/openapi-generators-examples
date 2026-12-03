import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { HTTPValidationErrorSchema, ParseKanaBadRequestSchema } from '../components'

export const validateKanaHandler = new Hono().post(
  '/validate_kana',
  describeRoute({
    tags: ['クエリ作成'],
    summary: 'テキストが AquesTalk 風記法に従っているか判定する',
    description:
      'テキストが AquesTalk 風記法に従っているかどうかを判定します。従っていない場合はエラーが返ります。',
    operationId: 'validate_kana',
    responses: {
      '200': {
        description: 'Successful Response',
        content: { 'application/json': { schema: resolver(v.boolean()) } },
      },
      '400': {
        description: 'テキストが不正です',
        content: { 'application/json': { schema: resolver(ParseKanaBadRequestSchema) } },
      },
      '422': {
        description: 'Validation Error',
        content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
      },
    },
  }),
  validator('query', v.object({ text: v.pipe(v.string(), v.description('判定する対象の文字列')) })),
  (c) => { throw new Error('Not implemented') },
)
