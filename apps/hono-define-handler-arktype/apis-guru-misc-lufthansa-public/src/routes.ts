import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const NameSchema = type({ '$?': 'string', '@LanguageCode?': 'string' }).describe(
  '2-letter ISO 639-1 language code for the corresponding item.',
)

export type Name = typeof NameSchema.infer

export const CoordinateSchema = type({
  'Latitude?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Decimal latitude. Range: -90 (South Pole) to +90 (North Pole), e.g. “51.540”.'),
  'Longitude?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Decimal longitude. Range: -180 (West of Prime Meridian) to +180 (East of Prime Meridian).',
    ),
}).describe('Container for coordinates.')

export type Coordinate = typeof CoordinateSchema.infer

export const AirportSchema = type({
  'AirportCode?': type('string').describe('3-letter IATA airport code, e.g. “TXL”.'),
  'CityCode?': type('string').describe('3-letter IATA city code, e.g. “BER”.'),
  'CountryCode?': type('string').describe('2-letter ISO 3166-1 country code, e.g. “DE”.'),
  'LocationType?': type('string').describe(' “Airport”, “RailwayStation” or “BusStation”.'),
  'Names?': type({
    'Name?': type(NameSchema).array().describe('Array: language specific full name of airport.'),
  }).describe('Container for airport names.'),
  'Position?': type({ 'Coordinate?': CoordinateSchema }).describe(
    'Physical location of an airport. This data section is optional and therefore not always present.',
  ),
  'TimeZoneId?': type('string').describe('Time zone name airport is in'),
  'UtcOffset?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Hour offset of airport to UTC time zone'),
}).describe('Array of all available airports or one airport matching the request.')

export type Airport = typeof AirportSchema.infer

export const LinkSchema = type({
  '@Href?': type('string').describe('Link to actual a resource.'),
  '@Rel?': type('string').describe(
    'Specifying kind of link such as ‘self’ (link that returned this response), ‘alternate’ (link that points to another resource) or ‘related’ (link that points to related resource).',
  ),
})

export type Link = typeof LinkSchema.infer

export const AirportResourceSchema = type({
  'Airports?': type({ 'Airport?': AirportSchema }).describe('Container for airport elements.'),
  'Meta?': type({
    '@Version?': 'string',
    'Link?': type(LinkSchema)
      .array()
      .describe('Array: links to resource itself and other related resources.'),
    'TotalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  }).describe('Container for meta links.'),
}).describe('Root element of airport response.')

export type AirportResource = typeof AirportResourceSchema.infer

export const AirportResponseSchema = type({ 'AirportResource?': AirportResourceSchema })

export type AirportResponse = typeof AirportResponseSchema.infer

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
  param: {
    '~standard': type({
      origin: 'string',
      destination: 'string',
      fromDate: 'string',
      productCode: type.enumerated(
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
      ),
    })['~standard'],
  },
  header: { '~standard': type({ accept: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getCargoShipmentTrackingAWBPrefixAWBNumberHandler = defineHandler({
  param: { '~standard': type({ aWBPrefix: 'string', aWBNumber: 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getOffersLoungesLocationHandler = defineHandler({
  param: { '~standard': type({ location: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'cabinClass?': 'string', 'tierCode?': 'string', 'lang?': 'string' })[
      '~standard'
    ],
  },
  header: { '~standard': type({ accept: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getOffersSeatmapsFlightNumberOriginDestinationDateCabinClassHandler = defineHandler({
  param: {
    '~standard': type({
      flightNumber: 'string',
      origin: 'string',
      destination: 'string',
      date: 'string',
      cabinClass: 'string',
    })['~standard'],
  },
  header: { '~standard': type({ accept: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getOperationsFlightstatusArrivalsAirportCodeFromDateTimeHandler = defineHandler({
  param: { '~standard': type({ airportCode: 'string', fromDateTime: 'string' })['~standard'] },
  query: { '~standard': type({ 'limit?': 'string', 'offset?': 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getOperationsFlightstatusDeparturesAirportCodeFromDateTimeHandler = defineHandler({
  param: { '~standard': type({ airportCode: 'string', fromDateTime: 'string' })['~standard'] },
  query: { '~standard': type({ 'limit?': 'string', 'offset?': 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getOperationsFlightstatusRouteOriginDestinationDateHandler = defineHandler({
  param: {
    '~standard': type({ origin: 'string', destination: 'string', date: 'string' })['~standard'],
  },
  query: { '~standard': type({ 'limit?': 'string', 'offset?': 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getOperationsFlightstatusFlightNumberDateHandler = defineHandler({
  param: { '~standard': type({ flightNumber: 'string', date: 'string' })['~standard'] },
  query: { '~standard': type({ 'limit?': 'string', 'offset?': 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getOperationsSchedulesOriginDestinationFromDateTimeHandler = defineHandler({
  param: {
    '~standard': type({ origin: 'string', destination: 'string', fromDateTime: 'string' })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      'directFlights?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': 'string',
      'offset?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ accept: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getReferencesAircraftAircraftCodeHandler = defineHandler({
  param: { '~standard': type({ aircraftCode: 'string' })['~standard'] },
  query: { '~standard': type({ 'limit?': 'string', 'offset?': 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getReferencesAirlinesAirlineCodeHandler = defineHandler({
  param: { '~standard': type({ airlineCode: 'string' })['~standard'] },
  query: { '~standard': type({ 'limit?': 'string', 'offset?': 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getReferencesAirportsNearestLatitudeLongitudeHandler = defineHandler({
  param: {
    '~standard': type({
      latitude: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      longitude: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: { '~standard': type({ 'lang?': 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getReferencesAirportsAirportCodeHandler = defineHandler({
  param: { '~standard': type({ airportCode: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'lang?': 'string',
      'limit?': 'string',
      'offset?': 'string',
      'LHoperated?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ accept: 'string' })['~standard'] },
  response: { '~standard': AirportResponseSchema['~standard'] },
})

export const getReferencesCitiesCityCodeHandler = defineHandler({
  param: { '~standard': type({ cityCode: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'lang?': 'string', 'limit?': 'string', 'offset?': 'string' })['~standard'],
  },
  header: { '~standard': type({ accept: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getReferencesCountriesCountryCodeHandler = defineHandler({
  param: { '~standard': type({ countryCode: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'lang?': 'string', 'limit?': 'string', 'offset?': 'string' })['~standard'],
  },
  header: { '~standard': type({ accept: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})
