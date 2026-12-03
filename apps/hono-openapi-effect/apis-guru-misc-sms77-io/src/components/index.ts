import { Schema } from 'effect'

export const CarrierSchema = Schema.Struct({
  country: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  network_code: Schema.optionalKey(Schema.String),
  network_type: Schema.optionalKey(
    Schema.Literals([
      'fixed_line',
      'fixed_line_or_mobile',
      'mobile',
      'pager',
      'personal_number',
      'premium_rate',
      'shared_cost',
      'toll_free',
      'uan',
      'unknown',
      'voicemail',
      'voip',
    ]),
  ),
}).annotate({ identifier: 'Carrier' })

export type Carrier = Schema.Schema.Type<typeof CarrierSchema>

export const MnpSchema = Schema.Struct({
  country: Schema.optionalKey(Schema.String),
  international_formatted: Schema.optionalKey(Schema.String),
  isPorted: Schema.optionalKey(Schema.Boolean),
  mccmnc: Schema.optionalKey(Schema.String),
  national_format: Schema.optionalKey(Schema.String),
  network: Schema.optionalKey(Schema.String),
  number: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Mnp' })

export type Mnp = Schema.Schema.Type<typeof MnpSchema>

export const RoamingSchema = Schema.Struct({
  roaming_country_code: Schema.optionalKey(Schema.String),
  roaming_network_code: Schema.optionalKey(Schema.String),
  roaming_network_name: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.Literals(['unknown', 'roaming', 'not_roaming'])),
}).annotate({ identifier: 'Roaming' })

export type Roaming = Schema.Schema.Type<typeof RoamingSchema>

export const ApiKeyAuthSecurityScheme = { in: 'header', name: 'X-API-Key', type: 'apiKey' }
