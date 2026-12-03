import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const referencesHandler = new Hono().get(
  '/references/seatdetails/:aircraftCode/:cabinCode',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        aircraftCode: Schema.String,
        cabinCode: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('C'))),
      }),
    ),
  ),
  sValidator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
  ),
  sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
