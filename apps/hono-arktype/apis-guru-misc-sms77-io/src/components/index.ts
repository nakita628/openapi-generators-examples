import { type } from 'arktype'

export const CarrierSchema = type({
  'country?': 'string',
  'name?': 'string',
  'network_code?': 'string',
  'network_type?':
    "'fixed_line' | 'fixed_line_or_mobile' | 'mobile' | 'pager' | 'personal_number' | 'premium_rate' | 'shared_cost' | 'toll_free' | 'uan' | 'unknown' | 'voicemail' | 'voip'",
})

export type Carrier = typeof CarrierSchema.infer

export const MnpSchema = type({
  'country?': 'string',
  'international_formatted?': 'string',
  'isPorted?': 'boolean',
  'mccmnc?': 'string',
  'national_format?': 'string',
  'network?': 'string',
  'number?': 'string',
})

export type Mnp = typeof MnpSchema.infer

export const RoamingSchema = type({
  'roaming_country_code?': 'string',
  'roaming_network_code?': 'string',
  'roaming_network_name?': 'string',
  'status?': "'unknown' | 'roaming' | 'not_roaming'",
})

export type Roaming = typeof RoamingSchema.infer

export const ApiKeyAuthSecurityScheme = { in: 'header', name: 'X-API-Key', type: 'apiKey' }
