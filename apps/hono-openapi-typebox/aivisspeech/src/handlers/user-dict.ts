import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  HTTPValidationErrorSchema,
  UserDictWordSchema,
  UserDictWordForCompatSchema,
} from '../components'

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

export const userDictHandler = new Hono().get(
  '/user_dict',
  describeRoute({
    tags: ['ユーザー辞書'],
    summary: 'ユーザー辞書に登録されている単語の一覧を取得する',
    description:
      'ユーザー辞書に登録されている単語の一覧を返します。<br>\n複合語アクセントのサポートを有効にするか次第で、返されるデータ型が変化します。<br>\nデフォルトでは、従来の API と互換性のある `UserDictWordForCompat` を返します。<br>\n`?enable_compound_accent=true` を指定すると、AivisSpeech Engine 1.1.0 以降で利用可能な `UserDictWord` を返します。',
    operationId: 'get_user_dict_words',
    responses: {
      '200': {
        description: 'ユーザー辞書に登録されている単語情報のリスト',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Record(
                  Type.String(),
                  Type.Union([UserDictWordSchema, UserDictWordForCompatSchema]),
                ),
              ),
            ),
          },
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
    toStandardSchemaV1(
      Type.Object({
        enable_compound_accent: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
