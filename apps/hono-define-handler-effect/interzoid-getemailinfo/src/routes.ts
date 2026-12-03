import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const getGetemailinfoHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ license: Schema.String, email: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Code: Schema.optionalKey(Schema.String),
      Credits: Schema.optionalKey(Schema.String),
      Email: Schema.optionalKey(Schema.String),
      Geolocation: Schema.optionalKey(Schema.String),
      Info: Schema.optionalKey(Schema.String),
      IsDisposable: Schema.optionalKey(Schema.String),
      IsEducational: Schema.optionalKey(Schema.String),
      IsGeneric: Schema.optionalKey(Schema.String),
      IsGovernment: Schema.optionalKey(Schema.String),
      IsOrganizational: Schema.optionalKey(Schema.String),
      IsVulgar: Schema.optionalKey(Schema.String),
      Response: Schema.optionalKey(Schema.String),
    }),
  ),
})
