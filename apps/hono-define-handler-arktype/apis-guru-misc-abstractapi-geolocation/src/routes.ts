import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const InlineResponse200Schema = type({
  'city?': 'string',
  'city_geoname_id?': 'number.integer',
  'connection?': type({
    'autonomous_system_number?': 'number.integer',
    'autonomous_system_organization?': 'string',
    'connection_type?': 'string',
    'isp_name?': 'string',
    'organization_name?': 'string',
  }),
  'continent?': 'string',
  'continent_code?': 'string',
  'continent_geoname_id?': 'number.integer',
  'country?': 'string',
  'country_code?': 'string',
  'country_geoname_id?': 'number.integer',
  'country_is_eu?': 'boolean',
  'currency?': type({ 'currency_code?': 'string', 'currency_name?': 'string' }),
  'flag?': type({ 'emoji?': 'string', 'png?': 'string', 'svg?': 'string', 'unicode?': 'string' }),
  'ip_address?': 'string',
  'latitude?': 'number',
  'longitude?': 'number',
  'postal_code?': 'string',
  'region?': 'string',
  'region_geoname_id?': 'number.integer',
  'region_iso_code?': 'string',
  'security?': type({ 'is_vpn?': 'boolean' }),
  'timezone?': type({
    'abbreviation?': 'string',
    'current_time?': 'string',
    'gmt_offset?': 'number.integer',
    'is_dst?': 'boolean',
    'name?': 'string',
  }),
})

export type InlineResponse200 = typeof InlineResponse200Schema.infer

export const getV1IndexHandler = defineHandler({
  query: {
    '~standard': type({ api_key: 'string', 'ip_address?': 'string', 'fields?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': InlineResponse200Schema['~standard'] },
})
