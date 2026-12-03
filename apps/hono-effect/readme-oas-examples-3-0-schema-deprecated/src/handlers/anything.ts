import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { PetSchema } from '../components'

export const anythingHandler = new Hono().post(
  '/anything',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        filter: Schema.optionalKey(Schema.Literals(['active', 'inactive'])),
        filterLegacy: Schema.optionalKey(Schema.Literals(['active', 'inactive'])),
        status: Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals(['available', 'pending', 'sold'])
                .pipe(Schema.withDecodingDefaultType(Effect.succeed('available')))
                .annotate({ jsonSchemaDeprecated: true }),
            ),
          ),
        ),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(PetSchema)),
  (c) => { throw new Error('Not implemented') },
)
