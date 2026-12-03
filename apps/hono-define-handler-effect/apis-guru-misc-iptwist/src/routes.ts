import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const RequestSchema = Schema.Struct({
  ip: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
      ),
    ),
  ),
})

export type Request = Schema.Schema.Type<typeof RequestSchema>

export const ResponseSchema = Schema.Struct({
  city: Schema.optionalKey(Schema.String),
  country: Schema.optionalKey(Schema.String),
  country_code: Schema.optionalKey(Schema.String),
  ip: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
      ),
    ),
  ),
  latitude: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  longitude: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  state: Schema.optionalKey(Schema.String),
  timezone: Schema.optionalKey(Schema.String),
  zip: Schema.optionalKey(Schema.String),
})

export type Response = Schema.Schema.Type<typeof ResponseSchema>

export const ApiKeyAuthSecurityScheme = { in: 'header', name: 'X-IPTWIST-TOKEN', type: 'apiKey' }

export const postHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RequestSchema),
  response: Schema.toStandardSchemaV1(ResponseSchema),
})
