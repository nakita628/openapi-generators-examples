import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const TokenSchema = Schema.Struct({
  access_token: Schema.Number.check(Schema.isInt32()),
  token_type: Schema.String,
  expires_in: Schema.Number.check(Schema.isInt32()),
})

export type Token = Schema.Schema.Type<typeof TokenSchema>

export const postAnythingHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      client_id: Schema.String,
      client_secret: Schema.String,
      scope: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TokenSchema),
})
