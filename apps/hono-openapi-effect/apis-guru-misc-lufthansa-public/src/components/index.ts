import { Schema } from 'effect'

export const NameSchema = Schema.Struct({
  $: Schema.optionalKey(Schema.String),
  '@LanguageCode': Schema.optionalKey(Schema.String),
})
  .annotate({ description: '2-letter ISO 639-1 language code for the corresponding item.' })
  .annotate({ identifier: 'Name' })

export type Name = Schema.Schema.Type<typeof NameSchema>

export const CoordinateSchema = Schema.Struct({
  Latitude: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'Decimal latitude. Range: -90 (South Pole) to +90 (North Pole), e.g. “51.540”.',
    }),
  ),
  Longitude: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Decimal longitude. Range: -180 (West of Prime Meridian) to +180 (East of Prime Meridian).',
    }),
  ),
})
  .annotate({ description: 'Container for coordinates.' })
  .annotate({ identifier: 'Coordinate' })

export type Coordinate = Schema.Schema.Type<typeof CoordinateSchema>

export const AirportSchema = Schema.Struct({
  AirportCode: Schema.optionalKey(
    Schema.String.annotate({ description: '3-letter IATA airport code, e.g. “TXL”.' }),
  ),
  CityCode: Schema.optionalKey(
    Schema.String.annotate({ description: '3-letter IATA city code, e.g. “BER”.' }),
  ),
  CountryCode: Schema.optionalKey(
    Schema.String.annotate({ description: '2-letter ISO 3166-1 country code, e.g. “DE”.' }),
  ),
  LocationType: Schema.optionalKey(
    Schema.String.annotate({ description: ' “Airport”, “RailwayStation” or “BusStation”.' }),
  ),
  Names: Schema.optionalKey(
    Schema.Struct({
      Name: Schema.optionalKey(
        Schema.Array(NameSchema).annotate({
          description: 'Array: language specific full name of airport.',
        }),
      ),
    }).annotate({ description: 'Container for airport names.' }),
  ),
  Position: Schema.optionalKey(
    Schema.Struct({ Coordinate: Schema.optionalKey(CoordinateSchema) }).annotate({
      description:
        'Physical location of an airport. This data section is optional and therefore not always present.',
    }),
  ),
  TimeZoneId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time zone name airport is in' }),
  ),
  UtcOffset: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Hour offset of airport to UTC time zone' }),
  ),
})
  .annotate({ description: 'Array of all available airports or one airport matching the request.' })
  .annotate({ identifier: 'Airport' })

export type Airport = Schema.Schema.Type<typeof AirportSchema>

export const LinkSchema = Schema.Struct({
  '@Href': Schema.optionalKey(
    Schema.String.annotate({ description: 'Link to actual a resource.' }),
  ),
  '@Rel': Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Specifying kind of link such as ‘self’ (link that returned this response), ‘alternate’ (link that points to another resource) or ‘related’ (link that points to related resource).',
    }),
  ),
}).annotate({ identifier: 'Link' })

export type Link = Schema.Schema.Type<typeof LinkSchema>

export const AirportResourceSchema = Schema.Struct({
  Airports: Schema.optionalKey(
    Schema.Struct({ Airport: Schema.optionalKey(AirportSchema) }).annotate({
      description: 'Container for airport elements.',
    }),
  ),
  Meta: Schema.optionalKey(
    Schema.Struct({
      '@Version': Schema.optionalKey(Schema.String),
      Link: Schema.optionalKey(
        Schema.Array(LinkSchema).annotate({
          description: 'Array: links to resource itself and other related resources.',
        }),
      ),
      TotalCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    }).annotate({ description: 'Container for meta links.' }),
  ),
})
  .annotate({ description: 'Root element of airport response.' })
  .annotate({ identifier: 'AirportResource' })

export type AirportResource = Schema.Schema.Type<typeof AirportResourceSchema>

export const AirportResponseSchema = Schema.Struct({
  AirportResource: Schema.optionalKey(AirportResourceSchema),
}).annotate({ identifier: 'AirportResponse' })

export type AirportResponse = Schema.Schema.Type<typeof AirportResponseSchema>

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
