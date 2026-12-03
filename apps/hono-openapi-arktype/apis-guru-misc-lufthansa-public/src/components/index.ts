import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const NameSchema = type({ '$?': 'string', '@LanguageCode?': 'string' })
  .describe('2-letter ISO 639-1 language code for the corresponding item.')
  .configure({ ref: 'Name' })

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
})
  .describe('Container for coordinates.')
  .configure({ ref: 'Coordinate' })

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
})
  .describe('Array of all available airports or one airport matching the request.')
  .configure({ ref: 'Airport' })

export type Airport = typeof AirportSchema.infer

export const LinkSchema = type({
  '@Href?': type('string').describe('Link to actual a resource.'),
  '@Rel?': type('string').describe(
    'Specifying kind of link such as ‘self’ (link that returned this response), ‘alternate’ (link that points to another resource) or ‘related’ (link that points to related resource).',
  ),
}).configure({ ref: 'Link' })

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
})
  .describe('Root element of airport response.')
  .configure({ ref: 'AirportResource' })

export type AirportResource = typeof AirportResourceSchema.infer

export const AirportResponseSchema = type({ 'AirportResource?': AirportResourceSchema }).configure({
  ref: 'AirportResponse',
})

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
