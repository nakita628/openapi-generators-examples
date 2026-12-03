import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const webauthHandler = new Hono().get(
  '/webauth',
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        client_id: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({ description: 'Client Application ID' }),
        ),
        id_transfer: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({ description: 'ID of the transfer' }),
        ),
        redirect_uri: Schema.optionalKey(Schema.String.annotate({ description: 'Redirect URI' })),
        state: Schema.optionalKey(Schema.String.annotate({ description: 'Optional state' })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
