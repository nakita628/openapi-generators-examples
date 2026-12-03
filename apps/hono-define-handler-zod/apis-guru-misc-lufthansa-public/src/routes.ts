import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const NameSchema = z
  .object({ $: z.string().exactOptional(), '@LanguageCode': z.string().exactOptional() })
  .meta({ description: '2-letter ISO 639-1 language code for the corresponding item.' })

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

export type Airport = z.infer<typeof AirportSchema>

export const LinkSchema = z.object({
  '@Href': z.string().meta({ description: 'Link to actual a resource.' }).exactOptional(),
  '@Rel': z
    .string()
    .meta({
      description:
        'Specifying kind of link such as ‘self’ (link that returned this response), ‘alternate’ (link that points to another resource) or ‘related’ (link that points to related resource).',
    })
    .exactOptional(),
})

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

export type AirportResource = z.infer<typeof AirportResourceSchema>

export const AirportResponseSchema = z.object({
  AirportResource: AirportResourceSchema.exactOptional(),
})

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

export const getCargoGetRouteOriginDestinationFromDateProductCodeHandler = defineHandler({
  param: z.object({
    origin: z.string(),
    destination: z.string(),
    fromDate: z.string(),
    productCode: z.enum([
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
  header: z.object({ accept: z.string() }),
  response: z.object({}),
})

export const getCargoShipmentTrackingAWBPrefixAWBNumberHandler = defineHandler({
  param: z.object({ aWBPrefix: z.string(), aWBNumber: z.string() }),
  header: z.object({ accept: z.string() }),
  response: z.object({}),
})

export const getOffersLoungesLocationHandler = defineHandler({
  param: z.object({ location: z.string() }),
  query: z.object({
    cabinClass: z.string().exactOptional(),
    tierCode: z.string().exactOptional(),
    lang: z.string().exactOptional(),
  }),
  header: z.object({ accept: z.string() }),
  response: z.object({}),
})

export const getOffersSeatmapsFlightNumberOriginDestinationDateCabinClassHandler = defineHandler({
  param: z.object({
    flightNumber: z.string(),
    origin: z.string(),
    destination: z.string(),
    date: z.string(),
    cabinClass: z.string(),
  }),
  header: z.object({ accept: z.string() }),
  response: z.object({}),
})

export const getOperationsFlightstatusArrivalsAirportCodeFromDateTimeHandler = defineHandler({
  param: z.object({ airportCode: z.string(), fromDateTime: z.string() }),
  query: z.object({ limit: z.string().exactOptional(), offset: z.string().exactOptional() }),
  header: z.object({ accept: z.string() }),
  response: z.object({}),
})

export const getOperationsFlightstatusDeparturesAirportCodeFromDateTimeHandler = defineHandler({
  param: z.object({ airportCode: z.string(), fromDateTime: z.string() }),
  query: z.object({ limit: z.string().exactOptional(), offset: z.string().exactOptional() }),
  header: z.object({ accept: z.string() }),
  response: z.object({}),
})

export const getOperationsFlightstatusRouteOriginDestinationDateHandler = defineHandler({
  param: z.object({ origin: z.string(), destination: z.string(), date: z.string() }),
  query: z.object({ limit: z.string().exactOptional(), offset: z.string().exactOptional() }),
  header: z.object({ accept: z.string() }),
  response: z.object({}),
})

export const getOperationsFlightstatusFlightNumberDateHandler = defineHandler({
  param: z.object({ flightNumber: z.string(), date: z.string() }),
  query: z.object({ limit: z.string().exactOptional(), offset: z.string().exactOptional() }),
  header: z.object({ accept: z.string() }),
  response: z.object({}),
})

export const getOperationsSchedulesOriginDestinationFromDateTimeHandler = defineHandler({
  param: z.object({ origin: z.string(), destination: z.string(), fromDateTime: z.string() }),
  query: z.object({
    directFlights: z.stringbool().exactOptional(),
    limit: z.string().exactOptional(),
    offset: z.string().exactOptional(),
  }),
  header: z.object({ accept: z.string() }),
  response: z.object({}),
})

export const getReferencesAircraftAircraftCodeHandler = defineHandler({
  param: z.object({ aircraftCode: z.string().default('33P') }),
  query: z.object({
    limit: z.string().default('20').exactOptional(),
    offset: z.string().default('0').exactOptional(),
  }),
  header: z.object({ accept: z.string() }),
  response: z.object({}),
})

export const getReferencesAirlinesAirlineCodeHandler = defineHandler({
  param: z.object({ airlineCode: z.string().default('LH') }),
  query: z.object({
    limit: z.string().default('20').exactOptional(),
    offset: z.string().default('0').exactOptional(),
  }),
  header: z.object({ accept: z.string() }),
  response: z.object({}),
})

export const getReferencesAirportsNearestLatitudeLongitudeHandler = defineHandler({
  param: z.object({
    latitude: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    longitude: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({ lang: z.string().exactOptional() }),
  header: z.object({ accept: z.string() }),
  response: z.object({}),
})

export const getReferencesAirportsAirportCodeHandler = defineHandler({
  param: z.object({ airportCode: z.string().default('TXL') }),
  query: z.object({
    lang: z.string().exactOptional(),
    limit: z.string().default('20').exactOptional(),
    offset: z.string().default('0').exactOptional(),
    LHoperated: z.stringbool().exactOptional(),
  }),
  header: z.object({ accept: z.string() }),
  response: AirportResponseSchema,
})

export const getReferencesCitiesCityCodeHandler = defineHandler({
  param: z.object({ cityCode: z.string().default('BER') }),
  query: z.object({
    lang: z.string().exactOptional(),
    limit: z.string().default('20').exactOptional(),
    offset: z.string().default('0').exactOptional(),
  }),
  header: z.object({ accept: z.string() }),
  response: z.object({}),
})

export const getReferencesCountriesCountryCodeHandler = defineHandler({
  param: z.object({ countryCode: z.string().default('DK') }),
  query: z.object({
    lang: z.string().exactOptional(),
    limit: z.string().default('20').exactOptional(),
    offset: z.string().default('0').exactOptional(),
  }),
  header: z.object({ accept: z.string() }),
  response: z.object({}),
})
