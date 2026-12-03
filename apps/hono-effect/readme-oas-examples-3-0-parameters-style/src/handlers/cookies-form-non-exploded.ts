import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const cookiesFormNonExplodedHandler = new Hono().get(
  '/cookies#formNonExploded',
  sValidator(
    'cookie',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        primitive: Schema.optionalKey(Schema.String),
        array: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        ),
        object: Schema.optionalKey(
          Schema.Struct({
            name: Schema.optionalKey(Schema.String),
            description: Schema.optionalKey(Schema.String),
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
