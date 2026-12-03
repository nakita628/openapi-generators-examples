import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const InlineResponse200Schema = z.object({
  city: z.string().exactOptional(),
  city_geoname_id: z.int().exactOptional(),
  connection: z
    .object({
      autonomous_system_number: z.int().exactOptional(),
      autonomous_system_organization: z.string().exactOptional(),
      connection_type: z.string().exactOptional(),
      isp_name: z.string().exactOptional(),
      organization_name: z.string().exactOptional(),
    })
    .exactOptional(),
  continent: z.string().exactOptional(),
  continent_code: z.string().exactOptional(),
  continent_geoname_id: z.int().exactOptional(),
  country: z.string().exactOptional(),
  country_code: z.string().exactOptional(),
  country_geoname_id: z.int().exactOptional(),
  country_is_eu: z.boolean().exactOptional(),
  currency: z
    .object({
      currency_code: z.string().exactOptional(),
      currency_name: z.string().exactOptional(),
    })
    .exactOptional(),
  flag: z
    .object({
      emoji: z.string().exactOptional(),
      png: z.string().exactOptional(),
      svg: z.string().exactOptional(),
      unicode: z.string().exactOptional(),
    })
    .exactOptional(),
  ip_address: z.string().exactOptional(),
  latitude: z.number().exactOptional(),
  longitude: z.number().exactOptional(),
  postal_code: z.string().exactOptional(),
  region: z.string().exactOptional(),
  region_geoname_id: z.int().exactOptional(),
  region_iso_code: z.string().exactOptional(),
  security: z.object({ is_vpn: z.boolean().exactOptional() }).exactOptional(),
  timezone: z
    .object({
      abbreviation: z.string().exactOptional(),
      current_time: z.string().exactOptional(),
      gmt_offset: z.int().exactOptional(),
      is_dst: z.boolean().exactOptional(),
      name: z.string().exactOptional(),
    })
    .exactOptional(),
})

export type InlineResponse200 = z.infer<typeof InlineResponse200Schema>

export const getV1IndexHandler = defineHandler({
  query: z.object({
    api_key: z.string(),
    ip_address: z
      .string()
      .meta({ examples: ['195.154.25.40'] })
      .exactOptional(),
    fields: z
      .string()
      .meta({ examples: ['country,city,timezone'] })
      .exactOptional(),
  }),
  response: InlineResponse200Schema,
})
