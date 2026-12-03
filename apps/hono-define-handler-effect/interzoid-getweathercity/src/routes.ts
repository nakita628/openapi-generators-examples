import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const getGetweatherHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ license: Schema.String, city: Schema.String, state: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      City: Schema.optionalKey(Schema.String),
      Code: Schema.optionalKey(Schema.String),
      Credits: Schema.optionalKey(Schema.String),
      RelativeHumidity: Schema.optionalKey(Schema.String),
      State: Schema.optionalKey(Schema.String),
      TempC: Schema.optionalKey(Schema.String),
      TempF: Schema.optionalKey(Schema.String),
      VisibilityMiles: Schema.optionalKey(Schema.String),
      Weather: Schema.optionalKey(Schema.String),
      WindDir: Schema.optionalKey(Schema.String),
      WindMPH: Schema.optionalKey(Schema.String),
    }),
  ),
})
