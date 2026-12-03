import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { UserDictWordSchema, UserDictWordForCompatSchema } from '../components'

export const importUserDictHandler = new Hono().post(
  '/import_user_dict',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        override: Schema.String.check(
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
          .annotate({ description: '重複したエントリがあった場合、上書きするかどうか' }),
      }),
    ),
  ),
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Record(
        Schema.String,
        Schema.Union([UserDictWordSchema, UserDictWordForCompatSchema]),
      ).annotate({ description: 'インポートするユーザー辞書のデータ' }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
