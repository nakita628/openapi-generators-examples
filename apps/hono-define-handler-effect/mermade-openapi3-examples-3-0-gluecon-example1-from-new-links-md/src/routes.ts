import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const getUsersUsernameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      firstname: Schema.optionalKey(Schema.String),
      lastname: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getUsersUseridPhotoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userid: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
})
