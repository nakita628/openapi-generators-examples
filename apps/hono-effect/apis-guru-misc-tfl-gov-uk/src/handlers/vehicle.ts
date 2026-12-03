import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const vehicleHandler = new Hono().get(
  '/Vehicle/:ids/Arrivals',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        ids: Schema.Unknown.pipe(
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
