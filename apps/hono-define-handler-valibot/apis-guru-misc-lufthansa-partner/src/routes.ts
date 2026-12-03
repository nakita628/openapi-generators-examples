import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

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
  param: v.object({ searchID: v.string() }),
  header: v.object({ accept: v.string() }),
  response: v.string(),
})

export const getOffersFaresAllfaresHandler = defineHandler({
  query: v.object({
    catalogues: v.string(),
    origin: v.string(),
    destination: v.string(),
    'travel-date': v.string(),
    'return-date': v.optional(v.string()),
    'cabin-class': v.optional(v.string(), 'economy'),
    travelers: v.optional(v.string()),
    'fare-family': v.optional(v.string(), 'smart'),
    trackingid: v.optional(v.string()),
  }),
  header: v.object({ accept: v.optional(v.string(), 'application/json') }),
  response: v.string(),
})

export const getOffersFaresBestfaresHandler = defineHandler({
  query: v.object({
    catalogues: v.string(),
    origin: v.string(),
    destination: v.string(),
    'travel-date': v.string(),
    'trip-duration': v.string(),
    range: v.string(),
    'cabin-class': v.optional(v.string()),
    country: v.optional(v.string()),
    trackingid: v.optional(v.string()),
    'fare-family': v.optional(v.string()),
  }),
  header: v.object({ accept: v.string() }),
  response: v.string(),
})

export const getOffersFaresDeeplinkHandler = defineHandler({
  query: v.object({
    catalogues: v.string(),
    trackingid: v.string(),
    country: v.string(),
    lang: v.string(),
    origin: v.optional(v.string()),
    'origin-name': v.optional(v.string()),
    destination: v.optional(v.string()),
    'destination-name': v.optional(v.string()),
    'travel-date': v.optional(v.string()),
    'return-date': v.optional(v.string()),
    'cabin-class': v.optional(v.string()),
    'outbound-segments': v.optional(v.string()),
    'return-segments': v.optional(v.string()),
    travelers: v.optional(v.string()),
    fare: v.optional(v.string()),
    'net-fare': v.optional(v.string()),
    'fare-currency': v.optional(v.string()),
    partnerid: v.optional(v.string()),
    'encryption-key': v.optional(v.string()),
  }),
  header: v.object({ accept: v.string() }),
  response: v.string(),
})

export const getOffersFaresDeeplinkFfpHandler = defineHandler({
  query: v.object({
    catalogues: v.string(),
    origin: v.string(),
    destination: v.string(),
    'travel-date': v.string(),
    trackingid: v.string(),
    country: v.string(),
    lang: v.string(),
    'return-date': v.optional(v.string()),
    'cabin-class': v.optional(v.string()),
    travelers: v.optional(v.string()),
    partnerid: v.optional(v.string()),
    'encryption-key': v.optional(v.string()),
  }),
  header: v.object({ accept: v.string() }),
  response: v.string(),
})

export const getOffersFaresDeeplinkItcoHandler = defineHandler({
  query: v.object({
    catalogues: v.string(),
    origin: v.string(),
    destination: v.string(),
    'travel-date': v.string(),
    'outbound-segments': v.string(),
    fare: v.string(),
    'fare-currency': v.string(),
    trackingid: v.string(),
    country: v.string(),
    lang: v.string(),
    'return-date': v.optional(v.string()),
    'cabin-class': v.optional(v.string()),
    'return-segments': v.optional(v.string()),
    travelers: v.optional(v.string()),
    'net-fare': v.optional(v.string()),
    partnerid: v.optional(v.string()),
    'encryption-key': v.optional(v.string()),
  }),
  header: v.object({ accept: v.string() }),
  response: v.string(),
})

export const getOffersFaresFaresHandler = defineHandler({
  query: v.object({
    catalogues: v.string(),
    segments: v.string(),
    carriers: v.string(),
    travelers: v.optional(v.string()),
    'fare-types': v.optional(v.string(), 'basic'),
  }),
  header: v.object({ accept: v.string() }),
  response: v.string(),
})

export const getOffersFaresLowestfaresHandler = defineHandler({
  query: v.object({
    catalogues: v.string(),
    origin: v.string(),
    destination: v.string(),
    'travel-date': v.string(),
    'return-date': v.optional(v.string()),
    'cabin-class': v.optional(v.string()),
    travelers: v.optional(v.string()),
    'fare-family': v.optional(v.string(), 'basic'),
    country: v.optional(v.string()),
  }),
  header: v.object({ accept: v.string() }),
  response: v.string(),
})

export const getOffersFaresSubscriptionsHandler = defineHandler({
  query: v.object({
    origin: v.string(),
    destination: v.string(),
    'cabin-class': v.string(),
    'trip-duration': v.string(),
    email: v.string(),
    lang: v.string(),
    country: v.optional(v.string()),
    trackingid: v.optional(v.string()),
  }),
  header: v.object({ accept: v.string() }),
  response: v.string(),
})

export const getOffersOndRouteOriginDestinationHandler = defineHandler({
  param: v.object({ origin: v.string(), destination: v.string() }),
  query: v.object({
    catalogues: v.optional(v.string(), 'LH'),
    limit: v.optional(v.string()),
    offset: v.optional(v.string()),
  }),
  header: v.object({ accept: v.string() }),
  response: v.string(),
})

export const getOffersOndStatusHandler = defineHandler({
  query: v.object({
    catalogues: v.optional(v.string(), 'LH'),
    'new-routes': v.optional(v.string()),
    'old-routes': v.optional(v.string()),
  }),
  header: v.object({ accept: v.string() }),
  response: v.string(),
})

export const getOffersOndTopHandler = defineHandler({
  query: v.object({ catalogues: v.optional(v.string(), 'LH'), origin: v.optional(v.string()) }),
  header: v.object({ accept: v.string() }),
  response: v.string(),
})

export const getOrdersOrdersOrderIDNameHandler = defineHandler({
  param: v.object({ orderID: v.string(), name: v.string() }),
  header: v.object({ accept: v.string() }),
  response: v.string(),
})

export const putPreflightAutocheckinTicketnumberHandler = defineHandler({
  param: v.object({ ticketnumber: v.string() }),
  query: v.object({ emailAddress: v.string() }),
  header: v.object({ accept: v.string() }),
  response: v.string(),
})

export const getPromotionsPriceoffersFlightsOndOriginDestinationHandler = defineHandler({
  param: v.object({ origin: v.string(), destination: v.string() }),
  query: v.object({
    departureDate: v.string(),
    returnDate: v.string(),
    service: v.optional(v.string(), 'amadeusBestPrice'),
  }),
  response: v.string(),
})

export const getReferencesSeatdetailsAircraftCodeCabinCodeHandler = defineHandler({
  param: v.object({ aircraftCode: v.string(), cabinCode: v.optional(v.string(), 'C') }),
  query: v.partial(v.object({ lang: v.string() })),
  header: v.object({ accept: v.string() }),
  response: v.string(),
})
