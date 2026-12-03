import { Type, type Static } from 'typebox'

export const NameSchema = Type.Object(
  { $: Type.Optional(Type.String()), '@LanguageCode': Type.Optional(Type.String()) },
  { ref: 'Name', description: '2-letter ISO 639-1 language code for the corresponding item.' },
)

export type Name = Static<typeof NameSchema>

export const CoordinateSchema = Type.Object(
  {
    Latitude: Type.Optional(
      Type.Number({
        description:
          'Decimal latitude. Range: -90 (South Pole) to +90 (North Pole), e.g. “51.540”.',
      }),
    ),
    Longitude: Type.Optional(
      Type.Number({
        description:
          'Decimal longitude. Range: -180 (West of Prime Meridian) to +180 (East of Prime Meridian).',
      }),
    ),
  },
  { ref: 'Coordinate', description: 'Container for coordinates.' },
)

export type Coordinate = Static<typeof CoordinateSchema>

export const AirportSchema = Type.Object(
  {
    AirportCode: Type.Optional(
      Type.String({ description: '3-letter IATA airport code, e.g. “TXL”.' }),
    ),
    CityCode: Type.Optional(Type.String({ description: '3-letter IATA city code, e.g. “BER”.' })),
    CountryCode: Type.Optional(
      Type.String({ description: '2-letter ISO 3166-1 country code, e.g. “DE”.' }),
    ),
    LocationType: Type.Optional(
      Type.String({ description: ' “Airport”, “RailwayStation” or “BusStation”.' }),
    ),
    Names: Type.Optional(
      Type.Object(
        {
          Name: Type.Optional(
            Type.Array(NameSchema, {
              description: 'Array: language specific full name of airport.',
            }),
          ),
        },
        { description: 'Container for airport names.' },
      ),
    ),
    Position: Type.Optional(
      Type.Object(
        { Coordinate: Type.Optional(CoordinateSchema) },
        {
          description:
            'Physical location of an airport. This data section is optional and therefore not always present.',
        },
      ),
    ),
    TimeZoneId: Type.Optional(Type.String({ description: 'Time zone name airport is in' })),
    UtcOffset: Type.Optional(
      Type.Number({ description: 'Hour offset of airport to UTC time zone' }),
    ),
  },
  {
    ref: 'Airport',
    description: 'Array of all available airports or one airport matching the request.',
  },
)

export type Airport = Static<typeof AirportSchema>

export const LinkSchema = Type.Object(
  {
    '@Href': Type.Optional(Type.String({ description: 'Link to actual a resource.' })),
    '@Rel': Type.Optional(
      Type.String({
        description:
          'Specifying kind of link such as ‘self’ (link that returned this response), ‘alternate’ (link that points to another resource) or ‘related’ (link that points to related resource).',
      }),
    ),
  },
  { ref: 'Link' },
)

export type Link = Static<typeof LinkSchema>

export const AirportResourceSchema = Type.Object(
  {
    Airports: Type.Optional(
      Type.Object(
        { Airport: Type.Optional(AirportSchema) },
        { description: 'Container for airport elements.' },
      ),
    ),
    Meta: Type.Optional(
      Type.Object(
        {
          '@Version': Type.Optional(Type.String()),
          Link: Type.Optional(
            Type.Array(LinkSchema, {
              description: 'Array: links to resource itself and other related resources.',
            }),
          ),
          TotalCount: Type.Optional(Type.Integer()),
        },
        { description: 'Container for meta links.' },
      ),
    ),
  },
  { ref: 'AirportResource', description: 'Root element of airport response.' },
)

export type AirportResource = Static<typeof AirportResourceSchema>

export const AirportResponseSchema = Type.Object(
  { AirportResource: Type.Optional(AirportResourceSchema) },
  { ref: 'AirportResponse' },
)

export type AirportResponse = Static<typeof AirportResponseSchema>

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
