import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const InlineResponse200Schema = Schema.Struct({
  city: Schema.optionalKey(Schema.String),
  city_geoname_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  connection: Schema.optionalKey(
    Schema.Struct({
      autonomous_system_number: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      autonomous_system_organization: Schema.optionalKey(Schema.String),
      connection_type: Schema.optionalKey(Schema.String),
      isp_name: Schema.optionalKey(Schema.String),
      organization_name: Schema.optionalKey(Schema.String),
    }),
  ),
  continent: Schema.optionalKey(Schema.String),
  continent_code: Schema.optionalKey(Schema.String),
  continent_geoname_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  country: Schema.optionalKey(Schema.String),
  country_code: Schema.optionalKey(Schema.String),
  country_geoname_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  country_is_eu: Schema.optionalKey(Schema.Boolean),
  currency: Schema.optionalKey(
    Schema.Struct({
      currency_code: Schema.optionalKey(Schema.String),
      currency_name: Schema.optionalKey(Schema.String),
    }),
  ),
  flag: Schema.optionalKey(
    Schema.Struct({
      emoji: Schema.optionalKey(Schema.String),
      png: Schema.optionalKey(Schema.String),
      svg: Schema.optionalKey(Schema.String),
      unicode: Schema.optionalKey(Schema.String),
    }),
  ),
  ip_address: Schema.optionalKey(Schema.String),
  latitude: Schema.optionalKey(Schema.Number),
  longitude: Schema.optionalKey(Schema.Number),
  postal_code: Schema.optionalKey(Schema.String),
  region: Schema.optionalKey(Schema.String),
  region_geoname_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  region_iso_code: Schema.optionalKey(Schema.String),
  security: Schema.optionalKey(Schema.Struct({ is_vpn: Schema.optionalKey(Schema.Boolean) })),
  timezone: Schema.optionalKey(
    Schema.Struct({
      abbreviation: Schema.optionalKey(Schema.String),
      current_time: Schema.optionalKey(Schema.String),
      gmt_offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      is_dst: Schema.optionalKey(Schema.Boolean),
      name: Schema.optionalKey(Schema.String),
    }),
  ),
})

export type InlineResponse200 = Schema.Schema.Type<typeof InlineResponse200Schema>

export const getV1IndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      api_key: Schema.String,
      ip_address: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['195.154.25.40'] }),
      ),
      fields: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['country,city,timezone'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(InlineResponse200Schema),
})
