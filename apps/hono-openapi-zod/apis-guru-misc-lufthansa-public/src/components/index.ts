import * as z from 'zod'

export const NameSchema = z
  .object({ $: z.string().exactOptional(), '@LanguageCode': z.string().exactOptional() })
  .meta({ description: '2-letter ISO 639-1 language code for the corresponding item.' })
  .meta({ ref: 'Name' })

export type Name = z.infer<typeof NameSchema>

export const CoordinateSchema = z
  .object({
    Latitude: z
      .float32()
      .meta({
        description:
          'Decimal latitude. Range: -90 (South Pole) to +90 (North Pole), e.g. “51.540”.',
      })
      .exactOptional(),
    Longitude: z
      .float32()
      .meta({
        description:
          'Decimal longitude. Range: -180 (West of Prime Meridian) to +180 (East of Prime Meridian).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Container for coordinates.' })
  .meta({ ref: 'Coordinate' })

export type Coordinate = z.infer<typeof CoordinateSchema>

export const AirportSchema = z
  .object({
    AirportCode: z
      .string()
      .meta({ description: '3-letter IATA airport code, e.g. “TXL”.' })
      .exactOptional(),
    CityCode: z
      .string()
      .meta({ description: '3-letter IATA city code, e.g. “BER”.' })
      .exactOptional(),
    CountryCode: z
      .string()
      .meta({ description: '2-letter ISO 3166-1 country code, e.g. “DE”.' })
      .exactOptional(),
    LocationType: z
      .string()
      .meta({ description: ' “Airport”, “RailwayStation” or “BusStation”.' })
      .exactOptional(),
    Names: z
      .object({
        Name: z
          .array(NameSchema)
          .meta({ description: 'Array: language specific full name of airport.' })
          .exactOptional(),
      })
      .meta({ description: 'Container for airport names.' })
      .exactOptional(),
    Position: z
      .object({ Coordinate: CoordinateSchema.exactOptional() })
      .meta({
        description:
          'Physical location of an airport. This data section is optional and therefore not always present.',
      })
      .exactOptional(),
    TimeZoneId: z.string().meta({ description: 'Time zone name airport is in' }).exactOptional(),
    UtcOffset: z
      .float32()
      .meta({ description: 'Hour offset of airport to UTC time zone' })
      .exactOptional(),
  })
  .meta({ description: 'Array of all available airports or one airport matching the request.' })
  .meta({ ref: 'Airport' })

export type Airport = z.infer<typeof AirportSchema>

export const LinkSchema = z
  .object({
    '@Href': z.string().meta({ description: 'Link to actual a resource.' }).exactOptional(),
    '@Rel': z
      .string()
      .meta({
        description:
          'Specifying kind of link such as ‘self’ (link that returned this response), ‘alternate’ (link that points to another resource) or ‘related’ (link that points to related resource).',
      })
      .exactOptional(),
  })
  .meta({ ref: 'Link' })

export type Link = z.infer<typeof LinkSchema>

export const AirportResourceSchema = z
  .object({
    Airports: z
      .object({ Airport: AirportSchema.exactOptional() })
      .meta({ description: 'Container for airport elements.' })
      .exactOptional(),
    Meta: z
      .object({
        '@Version': z.string().exactOptional(),
        Link: z
          .array(LinkSchema)
          .meta({ description: 'Array: links to resource itself and other related resources.' })
          .exactOptional(),
        TotalCount: z.int32().exactOptional(),
      })
      .meta({ description: 'Container for meta links.' })
      .exactOptional(),
  })
  .meta({ description: 'Root element of airport response.' })
  .meta({ ref: 'AirportResource' })

export type AirportResource = z.infer<typeof AirportResourceSchema>

export const AirportResponseSchema = z
  .object({ AirportResource: AirportResourceSchema.exactOptional() })
  .meta({ ref: 'AirportResponse' })

export type AirportResponse = z.infer<typeof AirportResponseSchema>

export const AuthSecurityScheme = {
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://api.lufthansa.com/v1/oauth/token',
      scopes: { 'read:LH Open API': 'read access' },
      tokenUrl: 'https://api.lufthansa.com/v1/oauth/token',
    },
  },
  type: 'oauth2',
}
