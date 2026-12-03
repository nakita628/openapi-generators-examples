import { t } from 'elysia'

export const NameSchema = t.Object(
  { $: t.Optional(t.String()), '@LanguageCode': t.Optional(t.String()) },
  { description: '2-letter ISO 639-1 language code for the corresponding item.' },
)

export const CoordinateSchema = t.Object(
  {
    Latitude: t.Optional(
      t.Number({
        format: 'float',
        description:
          'Decimal latitude. Range: -90 (South Pole) to +90 (North Pole), e.g. “51.540”.',
      }),
    ),
    Longitude: t.Optional(
      t.Number({
        format: 'float',
        description:
          'Decimal longitude. Range: -180 (West of Prime Meridian) to +180 (East of Prime Meridian).',
      }),
    ),
  },
  { description: 'Container for coordinates.' },
)

export const AirportSchema = t.Object(
  {
    AirportCode: t.Optional(t.String({ description: '3-letter IATA airport code, e.g. “TXL”.' })),
    CityCode: t.Optional(t.String({ description: '3-letter IATA city code, e.g. “BER”.' })),
    CountryCode: t.Optional(
      t.String({ description: '2-letter ISO 3166-1 country code, e.g. “DE”.' }),
    ),
    LocationType: t.Optional(
      t.String({ description: ' “Airport”, “RailwayStation” or “BusStation”.' }),
    ),
    Names: t.Optional(
      t.Object(
        {
          Name: t.Optional(
            t.Array(NameSchema, { description: 'Array: language specific full name of airport.' }),
          ),
        },
        { description: 'Container for airport names.' },
      ),
    ),
    Position: t.Optional(
      t.Object(
        { Coordinate: t.Optional(CoordinateSchema) },
        {
          description:
            'Physical location of an airport. This data section is optional and therefore not always present.',
        },
      ),
    ),
    TimeZoneId: t.Optional(t.String({ description: 'Time zone name airport is in' })),
    UtcOffset: t.Optional(
      t.Number({ format: 'float', description: 'Hour offset of airport to UTC time zone' }),
    ),
  },
  { description: 'Array of all available airports or one airport matching the request.' },
)

export const LinkSchema = t.Object({
  '@Href': t.Optional(t.String({ description: 'Link to actual a resource.' })),
  '@Rel': t.Optional(
    t.String({
      description:
        'Specifying kind of link such as ‘self’ (link that returned this response), ‘alternate’ (link that points to another resource) or ‘related’ (link that points to related resource).',
    }),
  ),
})

export const AirportResourceSchema = t.Object(
  {
    Airports: t.Optional(
      t.Object(
        { Airport: t.Optional(AirportSchema) },
        { description: 'Container for airport elements.' },
      ),
    ),
    Meta: t.Optional(
      t.Object(
        {
          '@Version': t.Optional(t.String()),
          Link: t.Optional(
            t.Array(LinkSchema, {
              description: 'Array: links to resource itself and other related resources.',
            }),
          ),
          TotalCount: t.Optional(
            t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
          ),
        },
        { description: 'Container for meta links.' },
      ),
    ),
  },
  { description: 'Root element of airport response.' },
)

export const AirportResponseSchema = t.Object({
  AirportResource: t.Optional(AirportResourceSchema),
})
