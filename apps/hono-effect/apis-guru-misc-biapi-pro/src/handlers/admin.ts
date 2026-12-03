import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const adminHandler = new Hono().post(
  '/admin/jwt',
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        duration: Schema.optionalKey(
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
            .annotate({
              description:
                "number of minute before the token expiration (0 for token that won't expire unless the client application is deleted) (default: 1)",
            }),
        ),
        scope: Schema.optionalKey(
          Schema.String.annotate({
            description: 'scope requested for the token (default: config)',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
