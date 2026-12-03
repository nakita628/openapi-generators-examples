import { defineHandler } from 'hono/factory'
import { Effect, Schema } from 'effect'

export const AuthSecurityScheme = {
  flows: {
    clientCredentials: {
      scopes: { 'read:LH Open API': 'read access' },
      tokenUrl: 'https://api.lufthansa.com/v1/partners/oauth/token',
    },
  },
  type: 'oauth2',
}

export const getBaggageBaggagetripandcontactSearchIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ searchID: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getOffersFaresAllfaresHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      catalogues: Schema.String,
      origin: Schema.String,
      destination: Schema.String,
      'travel-date': Schema.String,
      'return-date': Schema.optionalKey(Schema.String),
      'cabin-class': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('economy'))),
      travelers: Schema.optionalKey(Schema.String),
      'fare-family': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('smart'))),
      trackingid: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getOffersFaresBestfaresHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      catalogues: Schema.String,
      origin: Schema.String,
      destination: Schema.String,
      'travel-date': Schema.String,
      'trip-duration': Schema.String,
      range: Schema.String,
      'cabin-class': Schema.optionalKey(Schema.String),
      country: Schema.optionalKey(Schema.String),
      trackingid: Schema.optionalKey(Schema.String),
      'fare-family': Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getOffersFaresDeeplinkHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      catalogues: Schema.String,
      trackingid: Schema.String,
      country: Schema.String,
      lang: Schema.String,
      origin: Schema.optionalKey(Schema.String),
      'origin-name': Schema.optionalKey(Schema.String),
      destination: Schema.optionalKey(Schema.String),
      'destination-name': Schema.optionalKey(Schema.String),
      'travel-date': Schema.optionalKey(Schema.String),
      'return-date': Schema.optionalKey(Schema.String),
      'cabin-class': Schema.optionalKey(Schema.String),
      'outbound-segments': Schema.optionalKey(Schema.String),
      'return-segments': Schema.optionalKey(Schema.String),
      travelers: Schema.optionalKey(Schema.String),
      fare: Schema.optionalKey(Schema.String),
      'net-fare': Schema.optionalKey(Schema.String),
      'fare-currency': Schema.optionalKey(Schema.String),
      partnerid: Schema.optionalKey(Schema.String),
      'encryption-key': Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getOffersFaresDeeplinkFfpHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      catalogues: Schema.String,
      origin: Schema.String,
      destination: Schema.String,
      'travel-date': Schema.String,
      trackingid: Schema.String,
      country: Schema.String,
      lang: Schema.String,
      'return-date': Schema.optionalKey(Schema.String),
      'cabin-class': Schema.optionalKey(Schema.String),
      travelers: Schema.optionalKey(Schema.String),
      partnerid: Schema.optionalKey(Schema.String),
      'encryption-key': Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getOffersFaresDeeplinkItcoHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      catalogues: Schema.String,
      origin: Schema.String,
      destination: Schema.String,
      'travel-date': Schema.String,
      'outbound-segments': Schema.String,
      fare: Schema.String,
      'fare-currency': Schema.String,
      trackingid: Schema.String,
      country: Schema.String,
      lang: Schema.String,
      'return-date': Schema.optionalKey(Schema.String),
      'cabin-class': Schema.optionalKey(Schema.String),
      'return-segments': Schema.optionalKey(Schema.String),
      travelers: Schema.optionalKey(Schema.String),
      'net-fare': Schema.optionalKey(Schema.String),
      partnerid: Schema.optionalKey(Schema.String),
      'encryption-key': Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getOffersFaresFaresHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      catalogues: Schema.String,
      segments: Schema.String,
      carriers: Schema.String,
      travelers: Schema.optionalKey(Schema.String),
      'fare-types': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('basic'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getOffersFaresLowestfaresHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      catalogues: Schema.String,
      origin: Schema.String,
      destination: Schema.String,
      'travel-date': Schema.String,
      'return-date': Schema.optionalKey(Schema.String),
      'cabin-class': Schema.optionalKey(Schema.String),
      travelers: Schema.optionalKey(Schema.String),
      'fare-family': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('basic'))),
      country: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getOffersFaresSubscriptionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      origin: Schema.String,
      destination: Schema.String,
      'cabin-class': Schema.String,
      'trip-duration': Schema.String,
      email: Schema.String,
      lang: Schema.String,
      country: Schema.optionalKey(Schema.String),
      trackingid: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getOffersOndRouteOriginDestinationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ origin: Schema.String, destination: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      catalogues: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('LH'))),
      limit: Schema.optionalKey(Schema.String),
      offset: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getOffersOndStatusHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      catalogues: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('LH'))),
      'new-routes': Schema.optionalKey(Schema.String),
      'old-routes': Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getOffersOndTopHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      catalogues: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('LH'))),
      origin: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getOrdersOrdersOrderIDNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ orderID: Schema.String, name: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putPreflightAutocheckinTicketnumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ticketnumber: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ emailAddress: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getPromotionsPriceoffersFlightsOndOriginDestinationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ origin: Schema.String, destination: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      departureDate: Schema.String,
      returnDate: Schema.String,
      service: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('amadeusBestPrice')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getReferencesSeatdetailsAircraftCodeCabinCodeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      aircraftCode: Schema.String,
      cabinCode: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('C'))),
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.String),
})
