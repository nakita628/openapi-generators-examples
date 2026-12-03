import { t } from 'elysia'

export const CarrierSchema = t.Object({
  country: t.Optional(t.String()),
  name: t.Optional(t.String()),
  network_code: t.Optional(t.String()),
  network_type: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  ),
})

export const MnpSchema = t.Object({
  country: t.Optional(t.String()),
  international_formatted: t.Optional(t.String()),
  isPorted: t.Optional(t.Boolean()),
  mccmnc: t.Optional(t.String()),
  national_format: t.Optional(t.String()),
  network: t.Optional(t.String()),
  number: t.Optional(t.String()),
})

export const RoamingSchema = t.Object({
  roaming_country_code: t.Optional(t.String()),
  roaming_network_code: t.Optional(t.String()),
  roaming_network_name: t.Optional(t.String()),
  status: t.Optional(t.UnionEnum(['unknown', 'roaming', 'not_roaming'], { default: undefined })),
})
