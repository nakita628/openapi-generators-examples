import * as v from 'valibot'

export const CarrierSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Carrier' }),
)

export type Carrier = v.InferOutput<typeof CarrierSchema>

export const MnpSchema = v.pipe(
  v.partial(
    v.object({
      country: v.string(),
      international_formatted: v.string(),
      isPorted: v.boolean(),
      mccmnc: v.string(),
      national_format: v.string(),
      network: v.string(),
      number: v.string(),
    }),
  ),
  v.metadata({ ref: 'Mnp' }),
)

export type Mnp = v.InferOutput<typeof MnpSchema>

export const RoamingSchema = v.pipe(
  v.partial(
    v.object({
      roaming_country_code: v.string(),
      roaming_network_code: v.string(),
      roaming_network_name: v.string(),
      status: v.picklist(['unknown', 'roaming', 'not_roaming']),
    }),
  ),
  v.metadata({ ref: 'Roaming' }),
)

export type Roaming = v.InferOutput<typeof RoamingSchema>

export const ApiKeyAuthSecurityScheme = { in: 'header', name: 'X-API-Key', type: 'apiKey' }
