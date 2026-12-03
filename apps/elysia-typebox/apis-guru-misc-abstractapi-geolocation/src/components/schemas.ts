import { t } from 'elysia'

export const InlineResponse200Schema = t.Object({
  city: t.Optional(t.String()),
  city_geoname_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  connection: t.Optional(
    t.Object({
      autonomous_system_number: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      autonomous_system_organization: t.Optional(t.String()),
      connection_type: t.Optional(t.String()),
      isp_name: t.Optional(t.String()),
      organization_name: t.Optional(t.String()),
    }),
  ),
  continent: t.Optional(t.String()),
  continent_code: t.Optional(t.String()),
  continent_geoname_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  country: t.Optional(t.String()),
  country_code: t.Optional(t.String()),
  country_geoname_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  country_is_eu: t.Optional(t.Boolean()),
  currency: t.Optional(
    t.Object({ currency_code: t.Optional(t.String()), currency_name: t.Optional(t.String()) }),
  ),
  flag: t.Optional(
    t.Object({
      emoji: t.Optional(t.String()),
      png: t.Optional(t.String()),
      svg: t.Optional(t.String()),
      unicode: t.Optional(t.String()),
    }),
  ),
  ip_address: t.Optional(t.String()),
  latitude: t.Optional(t.Number()),
  longitude: t.Optional(t.Number()),
  postal_code: t.Optional(t.String()),
  region: t.Optional(t.String()),
  region_geoname_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  region_iso_code: t.Optional(t.String()),
  security: t.Optional(t.Object({ is_vpn: t.Optional(t.Boolean()) })),
  timezone: t.Optional(
    t.Object({
      abbreviation: t.Optional(t.String()),
      current_time: t.Optional(t.String()),
      gmt_offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      is_dst: t.Optional(t.Boolean()),
      name: t.Optional(t.String()),
    }),
  ),
})
