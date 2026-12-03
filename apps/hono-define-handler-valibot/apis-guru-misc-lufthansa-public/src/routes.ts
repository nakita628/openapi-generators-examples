import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const NameSchema = v.pipe(
  v.partial(v.object({ $: v.string(), '@LanguageCode': v.string() })),
  v.description('2-letter ISO 639-1 language code for the corresponding item.'),
)

export type Name = v.InferOutput<typeof NameSchema>

export const CoordinateSchema = v.pipe(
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
)

export type Coordinate = v.InferOutput<typeof CoordinateSchema>

export const AirportSchema = v.pipe(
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
)

export type Airport = v.InferOutput<typeof AirportSchema>

export const LinkSchema = v.partial(
  v.object({
    '@Href': v.pipe(v.string(), v.description('Link to actual a resource.')),
    '@Rel': v.pipe(
      v.string(),
      v.description(
        'Specifying kind of link such as ‘self’ (link that returned this response), ‘alternate’ (link that points to another resource) or ‘related’ (link that points to related resource).',
      ),
    ),
  }),
)

export type Link = v.InferOutput<typeof LinkSchema>

export const AirportResourceSchema = v.pipe(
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
)

export type AirportResource = v.InferOutput<typeof AirportResourceSchema>

export const AirportResponseSchema = v.partial(v.object({ AirportResource: AirportResourceSchema }))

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

export const getCargoGetRouteOriginDestinationFromDateProductCodeHandler = defineHandler({
  param: v.object({
    origin: v.string(),
    destination: v.string(),
    fromDate: v.string(),
    productCode: v.picklist([
      'FAN',
      'FCO',
      'FCP',
      'FDG',
      'FTF',
      'FUN',
      'FWN',
      'YCO',
      'YCP',
      'YDG',
      'YNB',
      'YNZ',
      'YTF',
      'YUN',
      'ZXB',
      'ZXF',
      'ZXR',
    ]),
  }),
  header: v.object({ accept: v.string() }),
  response: v.object({}),
})

export const getCargoShipmentTrackingAWBPrefixAWBNumberHandler = defineHandler({
  param: v.object({ aWBPrefix: v.string(), aWBNumber: v.string() }),
  header: v.object({ accept: v.string() }),
  response: v.object({}),
})

export const getOffersLoungesLocationHandler = defineHandler({
  param: v.object({ location: v.string() }),
  query: v.partial(v.object({ cabinClass: v.string(), tierCode: v.string(), lang: v.string() })),
  header: v.object({ accept: v.string() }),
  response: v.object({}),
})

export const getOffersSeatmapsFlightNumberOriginDestinationDateCabinClassHandler = defineHandler({
  param: v.object({
    flightNumber: v.string(),
    origin: v.string(),
    destination: v.string(),
    date: v.string(),
    cabinClass: v.string(),
  }),
  header: v.object({ accept: v.string() }),
  response: v.object({}),
})

export const getOperationsFlightstatusArrivalsAirportCodeFromDateTimeHandler = defineHandler({
  param: v.object({ airportCode: v.string(), fromDateTime: v.string() }),
  query: v.partial(v.object({ limit: v.string(), offset: v.string() })),
  header: v.object({ accept: v.string() }),
  response: v.object({}),
})

export const getOperationsFlightstatusDeparturesAirportCodeFromDateTimeHandler = defineHandler({
  param: v.object({ airportCode: v.string(), fromDateTime: v.string() }),
  query: v.partial(v.object({ limit: v.string(), offset: v.string() })),
  header: v.object({ accept: v.string() }),
  response: v.object({}),
})

export const getOperationsFlightstatusRouteOriginDestinationDateHandler = defineHandler({
  param: v.object({ origin: v.string(), destination: v.string(), date: v.string() }),
  query: v.partial(v.object({ limit: v.string(), offset: v.string() })),
  header: v.object({ accept: v.string() }),
  response: v.object({}),
})

export const getOperationsFlightstatusFlightNumberDateHandler = defineHandler({
  param: v.object({ flightNumber: v.string(), date: v.string() }),
  query: v.partial(v.object({ limit: v.string(), offset: v.string() })),
  header: v.object({ accept: v.string() }),
  response: v.object({}),
})

export const getOperationsSchedulesOriginDestinationFromDateTimeHandler = defineHandler({
  param: v.object({ origin: v.string(), destination: v.string(), fromDateTime: v.string() }),
  query: v.partial(
    v.object({
      directFlights: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      limit: v.string(),
      offset: v.string(),
    }),
  ),
  header: v.object({ accept: v.string() }),
  response: v.object({}),
})

export const getReferencesAircraftAircraftCodeHandler = defineHandler({
  param: v.object({ aircraftCode: v.optional(v.string(), '33P') }),
  query: v.object({ limit: v.optional(v.string(), '20'), offset: v.optional(v.string(), '0') }),
  header: v.object({ accept: v.string() }),
  response: v.object({}),
})

export const getReferencesAirlinesAirlineCodeHandler = defineHandler({
  param: v.object({ airlineCode: v.optional(v.string(), 'LH') }),
  query: v.object({ limit: v.optional(v.string(), '20'), offset: v.optional(v.string(), '0') }),
  header: v.object({ accept: v.string() }),
  response: v.object({}),
})

export const getReferencesAirportsNearestLatitudeLongitudeHandler = defineHandler({
  param: v.object({
    latitude: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    longitude: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.partial(v.object({ lang: v.string() })),
  header: v.object({ accept: v.string() }),
  response: v.object({}),
})

export const getReferencesAirportsAirportCodeHandler = defineHandler({
  param: v.object({ airportCode: v.optional(v.string(), 'TXL') }),
  query: v.object({
    lang: v.optional(v.string()),
    limit: v.optional(v.string(), '20'),
    offset: v.optional(v.string(), '0'),
    LHoperated: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  header: v.object({ accept: v.string() }),
  response: AirportResponseSchema,
})

export const getReferencesCitiesCityCodeHandler = defineHandler({
  param: v.object({ cityCode: v.optional(v.string(), 'BER') }),
  query: v.object({
    lang: v.optional(v.string()),
    limit: v.optional(v.string(), '20'),
    offset: v.optional(v.string(), '0'),
  }),
  header: v.object({ accept: v.string() }),
  response: v.object({}),
})

export const getReferencesCountriesCountryCodeHandler = defineHandler({
  param: v.object({ countryCode: v.optional(v.string(), 'DK') }),
  query: v.object({
    lang: v.optional(v.string()),
    limit: v.optional(v.string(), '20'),
    offset: v.optional(v.string(), '0'),
  }),
  header: v.object({ accept: v.string() }),
  response: v.object({}),
})
