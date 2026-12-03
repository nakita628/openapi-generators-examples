import * as v from 'valibot'

export const NameSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ $: v.string(), '@LanguageCode': v.string() })),
    v.description('2-letter ISO 639-1 language code for the corresponding item.'),
  ),
  v.metadata({ ref: 'Name' }),
)

export type Name = v.InferOutput<typeof NameSchema>

export const CoordinateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Latitude: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'Decimal latitude. Range: -90 (South Pole) to +90 (North Pole), e.g. “51.540”.',
          ),
        ),
        Longitude: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'Decimal longitude. Range: -180 (West of Prime Meridian) to +180 (East of Prime Meridian).',
          ),
        ),
      }),
    ),
    v.description('Container for coordinates.'),
  ),
  v.metadata({ ref: 'Coordinate' }),
)

export type Coordinate = v.InferOutput<typeof CoordinateSchema>

export const AirportSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AirportCode: v.pipe(v.string(), v.description('3-letter IATA airport code, e.g. “TXL”.')),
        CityCode: v.pipe(v.string(), v.description('3-letter IATA city code, e.g. “BER”.')),
        CountryCode: v.pipe(
          v.string(),
          v.description('2-letter ISO 3166-1 country code, e.g. “DE”.'),
        ),
        LocationType: v.pipe(
          v.string(),
          v.description(' “Airport”, “RailwayStation” or “BusStation”.'),
        ),
        Names: v.pipe(
          v.partial(
            v.object({
              Name: v.pipe(
                v.array(NameSchema),
                v.description('Array: language specific full name of airport.'),
              ),
            }),
          ),
          v.description('Container for airport names.'),
        ),
        Position: v.pipe(
          v.partial(v.object({ Coordinate: CoordinateSchema })),
          v.description(
            'Physical location of an airport. This data section is optional and therefore not always present.',
          ),
        ),
        TimeZoneId: v.pipe(v.string(), v.description('Time zone name airport is in')),
        UtcOffset: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Hour offset of airport to UTC time zone'),
        ),
      }),
    ),
    v.description('Array of all available airports or one airport matching the request.'),
  ),
  v.metadata({ ref: 'Airport' }),
)

export type Airport = v.InferOutput<typeof AirportSchema>

export const LinkSchema = v.pipe(
  v.partial(
    v.object({
      '@Href': v.pipe(v.string(), v.description('Link to actual a resource.')),
      '@Rel': v.pipe(
        v.string(),
        v.description(
          'Specifying kind of link such as ‘self’ (link that returned this response), ‘alternate’ (link that points to another resource) or ‘related’ (link that points to related resource).',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'Link' }),
)

export type Link = v.InferOutput<typeof LinkSchema>

export const AirportResourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Airports: v.pipe(
          v.partial(v.object({ Airport: AirportSchema })),
          v.description('Container for airport elements.'),
        ),
        Meta: v.pipe(
          v.partial(
            v.object({
              '@Version': v.string(),
              Link: v.pipe(
                v.array(LinkSchema),
                v.description('Array: links to resource itself and other related resources.'),
              ),
              TotalCount: v.pipe(
                v.number(),
                v.integer(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            }),
          ),
          v.description('Container for meta links.'),
        ),
      }),
    ),
    v.description('Root element of airport response.'),
  ),
  v.metadata({ ref: 'AirportResource' }),
)

export type AirportResource = v.InferOutput<typeof AirportResourceSchema>

export const AirportResponseSchema = v.pipe(
  v.partial(v.object({ AirportResource: AirportResourceSchema })),
  v.metadata({ ref: 'AirportResponse' }),
)

export type AirportResponse = v.InferOutput<typeof AirportResponseSchema>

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
