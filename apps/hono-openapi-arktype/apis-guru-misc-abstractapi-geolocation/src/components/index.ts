import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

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
}).configure({ ref: 'inline_response_200' })

export type InlineResponse200 = typeof InlineResponse200Schema.infer
