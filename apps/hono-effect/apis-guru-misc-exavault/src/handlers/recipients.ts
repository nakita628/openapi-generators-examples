import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const recipientsHandler = new Hono().post(
  '/recipients/shares/invites/:shareId',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        shareId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      }),
    ),
  ),
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'ev-api-key': Schema.String, 'ev-access-token': Schema.String }),
    ),
  ),
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        recipientId: Schema.optionalKey(
          Schema.Number.check(Schema.isInt32()).annotate({
            description: 'ID number of recipient to send a new invitation to.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
