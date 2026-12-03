import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const callsEndHandler = new Hono().post(
  '/calls.end',
  sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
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
            .annotate({ description: 'Call duration in seconds' }),
        ),
        id: Schema.String.annotate({
          description:
            '`id` returned when registering the call using the [`calls.add`](/methods/calls.add) method.',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
