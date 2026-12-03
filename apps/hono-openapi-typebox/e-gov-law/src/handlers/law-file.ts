import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorInfoSchema, FileTypeSchema } from '../components'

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

export const lawFileHandler = new Hono().get(
  '/law_file/:file_type/:law_id_or_num_or_revision_id',
  describeRoute({
    tags: ['laws-api'],
    summary: '法令本文ファイル取得API',
    operationId: 'get-law_file',
    description:
      '## 概要\n> &nbsp;&nbsp;法令ID（`law_id`）、法令番号（`law_num`）、法令履歴ID（`law_revision_id`）のいずれかと、ファイル種別（`file_type`）を指定必須として、<br>\n> &nbsp;&nbsp;法令本文をダウンロードすることができます。\n',
    responses: {
      '200': {
        description: '200 リクエスト処理、レスポンス処理が正しく行えた時',
        content: {
          '*/*': {
            schema: resolver(
              toStandardSchemaV1(Type.String({ description: '法令本文ファイル（バイナリ形式）' })),
            ),
            examples: { 'Example 1': { value: '（ここにレスポンスボディが返却されます）' } },
          },
        },
      },
      '400': {
        description: '400 Bad Request API クライアント側の問題によるエラー発生時',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ErrorInfoSchema)),
            examples: {
              'Example 1': { $ref: '#/components/examples/example_law_file_400error_json' },
            },
          },
          'application/xml': {
            schema: resolver(toStandardSchemaV1(ErrorInfoSchema)),
            examples: {
              'Example 2': { $ref: '#/components/examples/example_law_file_400error_xml' },
            },
          },
        },
      },
      '500': {
        description: '500 Internal Server Error サーバ内処理でエラー発生時',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ErrorInfoSchema)),
            examples: {
              'Example 1': { $ref: '#/components/examples/example_law_file_500error_json' },
            },
          },
          'application/xml': {
            schema: resolver(toStandardSchemaV1(ErrorInfoSchema)),
            examples: {
              'Example 2': { $ref: '#/components/examples/example_law_file_500error_xml' },
            },
          },
        },
      },
    },
  }),
  validator(
    'param',
    toStandardSchemaV1(
      Type.Object({ law_id_or_num_or_revision_id: Type.String(), file_type: FileTypeSchema }),
    ),
  ),
  validator(
    'query',
    toStandardSchemaV1(Type.Object({ asof: Type.Optional(Type.String({ format: 'date' })) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
