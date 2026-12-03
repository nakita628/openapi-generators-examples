import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { HTTPValidationErrorSchema, WordTypesSchema } from '../components'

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

export const userDictWordHandler = new Hono()
  .post(
    '/user_dict_word',
    describeRoute({
      tags: ['ユーザー辞書'],
      summary: 'ユーザー辞書に単語を追加する',
      description:
        'ユーザー辞書に単語を追加します。<br>\n複合語を辞書に追加するには、`?surface=新田&surface=真剣佑&pronunciation=あらた&pronunciation=まっけんゆう&accent_type=1&accent_type=3` のように、`surface`, `pronunciation`, `accent_type` を同じ長さのリストで指定します。',
      operationId: 'add_user_dict_word',
      responses: {
        '200': {
          description: '追加した単語の UUID',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) } },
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
      toStandardSchemaV1(
        Type.Object({
          surface: Type.Array(Type.String(), { description: '単語の表層形' }),
          pronunciation: Type.Array(Type.String(), { description: '単語の発音（カタカナ）' }),
          accent_type: Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            {
              description:
                '東京式アクセントにおけるアクセント型<br>音高が下がる直前のモーラのインデックスを 1-indexed で指定します。0 は平板型を意味します。<br>例として、`surface: ["新田", "真剣佑"], pronunciation: ["あらた", "まっけんゆう"]` のとき、`accent_type: [1, 3]` (新田 → 頭高型, 真剣佑 → 中高型) のように指定します。',
            },
          ),
          word_type: Type.Optional(Type.Intersect([WordTypesSchema], { default: 'PROPER_NOUN' })),
          priority: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '5' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 10,
                () => 'must be <= 10',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user_dict_word/:word_uuid',
    describeRoute({
      tags: ['ユーザー辞書'],
      summary: 'ユーザー辞書に登録されている単語を更新する',
      description:
        'ユーザー辞書に登録されている単語を更新します。<br>\n複合語を辞書に追加するには、`?surface=新田&surface=真剣佑&pronunciation=あらた&pronunciation=まっけんゆう&accent_type=1&accent_type=3` のように、`surface`, `pronunciation`, `accent_type` を同じ長さのリストで指定します。',
      operationId: 'update_user_dict_word',
      responses: {
        '204': { description: 'Successful Response' },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ word_uuid: Type.String({ description: '更新する単語の UUID' }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          surface: Type.Array(Type.String(), { description: '単語の表層形' }),
          pronunciation: Type.Array(Type.String(), { description: '単語の発音（カタカナ）' }),
          accent_type: Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            {
              description:
                '東京式アクセントにおけるアクセント型<br>音高が下がる直前のモーラのインデックスを 1-indexed で指定します。0 は平板型を意味します。<br>例として、`surface: ["新田", "真剣佑"], pronunciation: ["あらた", "まっけんゆう"]` のとき、`accent_type: [1, 3]` (新田 → 頭高型, 真剣佑 → 中高型) のように指定します。',
            },
          ),
          word_type: Type.Optional(Type.Intersect([WordTypesSchema], { default: 'PROPER_NOUN' })),
          priority: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '5' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 10,
                () => 'must be <= 10',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user_dict_word/:word_uuid',
    describeRoute({
      tags: ['ユーザー辞書'],
      summary: 'ユーザー辞書に登録されている単語を削除する',
      description: 'ユーザー辞書に登録されている単語を削除します。',
      operationId: 'delete_user_dict_word',
      responses: {
        '204': { description: 'Successful Response' },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ word_uuid: Type.String({ description: '削除する単語の UUID' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
