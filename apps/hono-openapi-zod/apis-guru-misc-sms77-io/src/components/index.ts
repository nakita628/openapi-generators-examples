import * as z from 'zod'

export const CarrierSchema = z
  .object({
    country: z.string().exactOptional(),
    name: z.string().exactOptional(),
    network_code: z.string().exactOptional(),
    network_type: z
      .enum([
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
      ])
      .exactOptional(),
  })
  .meta({ ref: 'Carrier' })

export type Carrier = z.infer<typeof CarrierSchema>

export const MnpSchema = z
  .object({
    country: z.string().exactOptional(),
    international_formatted: z.string().exactOptional(),
    isPorted: z.boolean().exactOptional(),
    mccmnc: z.string().exactOptional(),
    national_format: z.string().exactOptional(),
    network: z.string().exactOptional(),
    number: z.string().exactOptional(),
  })
  .meta({ ref: 'Mnp' })

export type Mnp = z.infer<typeof MnpSchema>

export const RoamingSchema = z
  .object({
    roaming_country_code: z.string().exactOptional(),
    roaming_network_code: z.string().exactOptional(),
    roaming_network_name: z.string().exactOptional(),
    status: z.enum(['unknown', 'roaming', 'not_roaming']).exactOptional(),
  })
  .meta({ ref: 'Roaming' })

export type Roaming = z.infer<typeof RoamingSchema>

export const ApiKeyAuthSecurityScheme = { in: 'header', name: 'X-API-Key', type: 'apiKey' }
