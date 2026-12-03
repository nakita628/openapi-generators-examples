import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const postSubscribeHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      url: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
    }),
  ),
})
