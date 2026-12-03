import * as v from 'valibot'

export const CarrierSchema = v.partial(
  v.object({
    country: v.string(),
    name: v.string(),
    network_code: v.string(),
    network_type: v.picklist([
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
  }),
)

export type Carrier = v.InferOutput<typeof CarrierSchema>

export const MnpSchema = v.partial(
  v.object({
    country: v.string(),
    international_formatted: v.string(),
    isPorted: v.boolean(),
    mccmnc: v.string(),
    national_format: v.string(),
    network: v.string(),
    number: v.string(),
  }),
)

export type Mnp = v.InferOutput<typeof MnpSchema>

export const RoamingSchema = v.partial(
  v.object({
    roaming_country_code: v.string(),
    roaming_network_code: v.string(),
    roaming_network_name: v.string(),
    status: v.picklist(['unknown', 'roaming', 'not_roaming']),
  }),
)

export type Roaming = v.InferOutput<typeof RoamingSchema>

export const ApiKeyAuthSecurityScheme = { in: 'header', name: 'X-API-Key', type: 'apiKey' }
