import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const authorizationHandler = new Hono().get(
  '/authorization/users',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        user_id: Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
