import { Type, type Static } from 'typebox'

export const InlineResponse200Schema = Type.Object(
  {
    city: Type.Optional(Type.String()),
    city_geoname_id: Type.Optional(Type.Integer()),
    connection: Type.Optional(
      Type.Object({
        autonomous_system_number: Type.Optional(Type.Integer()),
        autonomous_system_organization: Type.Optional(Type.String()),
        connection_type: Type.Optional(Type.String()),
        isp_name: Type.Optional(Type.String()),
        organization_name: Type.Optional(Type.String()),
      }),
    ),
    continent: Type.Optional(Type.String()),
    continent_code: Type.Optional(Type.String()),
    continent_geoname_id: Type.Optional(Type.Integer()),
    country: Type.Optional(Type.String()),
    country_code: Type.Optional(Type.String()),
    country_geoname_id: Type.Optional(Type.Integer()),
    country_is_eu: Type.Optional(Type.Boolean()),
    currency: Type.Optional(
      Type.Object({
        currency_code: Type.Optional(Type.String()),
        currency_name: Type.Optional(Type.String()),
      }),
    ),
    flag: Type.Optional(
      Type.Object({
        emoji: Type.Optional(Type.String()),
        png: Type.Optional(Type.String()),
        svg: Type.Optional(Type.String()),
        unicode: Type.Optional(Type.String()),
      }),
    ),
    ip_address: Type.Optional(Type.String()),
    latitude: Type.Optional(Type.Number()),
    longitude: Type.Optional(Type.Number()),
    postal_code: Type.Optional(Type.String()),
    region: Type.Optional(Type.String()),
    region_geoname_id: Type.Optional(Type.Integer()),
    region_iso_code: Type.Optional(Type.String()),
    security: Type.Optional(Type.Object({ is_vpn: Type.Optional(Type.Boolean()) })),
    timezone: Type.Optional(
      Type.Object({
        abbreviation: Type.Optional(Type.String()),
        current_time: Type.Optional(Type.String()),
        gmt_offset: Type.Optional(Type.Integer()),
        is_dst: Type.Optional(Type.Boolean()),
        name: Type.Optional(Type.String()),
      }),
    ),
  },
  { ref: 'inline_response_200' },
)

export type InlineResponse200 = Static<typeof InlineResponse200Schema>
