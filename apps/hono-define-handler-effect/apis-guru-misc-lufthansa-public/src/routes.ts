import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const NameSchema = Schema.Struct({
  $: Schema.optionalKey(Schema.String),
  '@LanguageCode': Schema.optionalKey(Schema.String),
}).annotate({ description: '2-letter ISO 639-1 language code for the corresponding item.' })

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
}).annotate({ description: 'Container for coordinates.' })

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
}).annotate({ description: 'Array of all available airports or one airport matching the request.' })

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
})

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
}).annotate({ description: 'Root element of airport response.' })

export type AirportResource = Schema.Schema.Type<typeof AirportResourceSchema>

export const AirportResponseSchema = Schema.Struct({
  AirportResource: Schema.optionalKey(AirportResourceSchema),
})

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

export const getCargoGetRouteOriginDestinationFromDateProductCodeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      origin: Schema.String,
      destination: Schema.String,
      fromDate: Schema.String,
      productCode: Schema.Literals([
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
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getCargoShipmentTrackingAWBPrefixAWBNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ aWBPrefix: Schema.String, aWBNumber: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getOffersLoungesLocationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ location: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cabinClass: Schema.optionalKey(Schema.String),
      tierCode: Schema.optionalKey(Schema.String),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getOffersSeatmapsFlightNumberOriginDestinationDateCabinClassHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      flightNumber: Schema.String,
      origin: Schema.String,
      destination: Schema.String,
      date: Schema.String,
      cabinClass: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getOperationsFlightstatusArrivalsAirportCodeFromDateTimeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ airportCode: Schema.String, fromDateTime: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(Schema.String),
      offset: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getOperationsFlightstatusDeparturesAirportCodeFromDateTimeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ airportCode: Schema.String, fromDateTime: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(Schema.String),
      offset: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getOperationsFlightstatusRouteOriginDestinationDateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ origin: Schema.String, destination: Schema.String, date: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(Schema.String),
      offset: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getOperationsFlightstatusFlightNumberDateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ flightNumber: Schema.String, date: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(Schema.String),
      offset: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getOperationsSchedulesOriginDestinationFromDateTimeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      origin: Schema.String,
      destination: Schema.String,
      fromDateTime: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      directFlights: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      limit: Schema.optionalKey(Schema.String),
      offset: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getReferencesAircraftAircraftCodeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      aircraftCode: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('33P'))),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('20'))),
      offset: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getReferencesAirlinesAirlineCodeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      airlineCode: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('LH'))),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('20'))),
      offset: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getReferencesAirportsNearestLatitudeLongitudeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      latitude: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      longitude: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getReferencesAirportsAirportCodeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      airportCode: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('TXL'))),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      lang: Schema.optionalKey(Schema.String),
      limit: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('20'))),
      offset: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))),
      LHoperated: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String })),
  response: Schema.toStandardSchemaV1(AirportResponseSchema),
})

export const getReferencesCitiesCityCodeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      cityCode: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('BER'))),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      lang: Schema.optionalKey(Schema.String),
      limit: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('20'))),
      offset: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getReferencesCountriesCountryCodeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      countryCode: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('DK'))),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      lang: Schema.optionalKey(Schema.String),
      limit: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('20'))),
      offset: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})
