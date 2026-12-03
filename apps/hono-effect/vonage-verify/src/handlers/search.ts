import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { ApiKeySchema, ApiSecretSchema } from '../components'

export const searchHandler = new Hono().get(
  '/search/:format',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.Literals(['json', 'xml']) })),
  ),
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        api_key: ApiKeySchema,
        api_secret: ApiSecretSchema,
        request_id: Schema.String,
        request_ids: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.String.annotate({
                  jsonSchemaExamples: ['abcdef0123456789abcdef0123456789'],
                }),
              ).check(Schema.isMaxLength(10)),
            ),
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
