import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  HTTPValidationErrorSchema,
  UserDictWordSchema,
  UserDictWordForCompatSchema,
} from '../components'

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
              Schema.toStandardSchemaV1(
                Schema.Record(
                  Schema.String,
                  Schema.Union([UserDictWordSchema, UserDictWordForCompatSchema]),
                ),
              ),
            ),
          },
        },
      },
      '422': {
        description: 'Validation Error',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
          },
        },
      },
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        enable_compound_accent: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
          .annotate({
            description:
              '複数のアクセント句を持つ単語の扱いを指定する<br>false の場合は API 互換性のため、最初のアクセント句の情報のみを返します。<br>未指定時は `false` が設定されます。',
          }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
