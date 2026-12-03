import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { HTTPValidationErrorSchema, ParseKanaBadRequestSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Boolean())) } },
      },
      '400': {
        description: 'テキストが不正です',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ParseKanaBadRequestSchema)) },
        },
      },
      '422': {
        description: 'Validation Error',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
        },
      },
    },
  }),
  validator(
    'query',
    toStandardSchemaV1(Type.Object({ text: Type.String({ description: '判定する対象の文字列' }) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
