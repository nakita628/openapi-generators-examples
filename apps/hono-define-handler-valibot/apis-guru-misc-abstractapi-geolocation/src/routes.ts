import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const InlineResponse200Schema = v.partial(
  v.object({
    city: v.string(),
    city_geoname_id: v.pipe(v.number(), v.integer()),
    connection: v.partial(
      v.object({
        autonomous_system_number: v.pipe(v.number(), v.integer()),
        autonomous_system_organization: v.string(),
        connection_type: v.string(),
        isp_name: v.string(),
        organization_name: v.string(),
      }),
    ),
    continent: v.string(),
    continent_code: v.string(),
    continent_geoname_id: v.pipe(v.number(), v.integer()),
    country: v.string(),
    country_code: v.string(),
    country_geoname_id: v.pipe(v.number(), v.integer()),
    country_is_eu: v.boolean(),
    currency: v.partial(v.object({ currency_code: v.string(), currency_name: v.string() })),
    flag: v.partial(
      v.object({ emoji: v.string(), png: v.string(), svg: v.string(), unicode: v.string() }),
    ),
    ip_address: v.string(),
    latitude: v.number(),
    longitude: v.number(),
    postal_code: v.string(),
    region: v.string(),
    region_geoname_id: v.pipe(v.number(), v.integer()),
    region_iso_code: v.string(),
    security: v.partial(v.object({ is_vpn: v.boolean() })),
    timezone: v.partial(
      v.object({
        abbreviation: v.string(),
        current_time: v.string(),
        gmt_offset: v.pipe(v.number(), v.integer()),
        is_dst: v.boolean(),
        name: v.string(),
      }),
    ),
  }),
)

export type InlineResponse200 = v.InferOutput<typeof InlineResponse200Schema>

export const getV1IndexHandler = defineHandler({
  query: v.object({
    api_key: v.string(),
    ip_address: v.optional(v.pipe(v.string(), v.metadata({ examples: ['195.154.25.40'] }))),
    fields: v.optional(v.pipe(v.string(), v.metadata({ examples: ['country,city,timezone'] }))),
  }),
  response: InlineResponse200Schema,
})
