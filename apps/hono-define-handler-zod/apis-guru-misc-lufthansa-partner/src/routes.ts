import { defineHandler } from 'hono/factory'
import * as z from 'zod'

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
  param: z.object({ searchID: z.string() }),
  header: z.object({ accept: z.string() }),
  response: z.string(),
})

export const getOffersFaresAllfaresHandler = defineHandler({
  query: z.object({
    catalogues: z.string(),
    origin: z.string(),
    destination: z.string(),
    'travel-date': z.string(),
    'return-date': z.string().exactOptional(),
    'cabin-class': z.string().default('economy').exactOptional(),
    travelers: z.string().exactOptional(),
    'fare-family': z.string().default('smart').exactOptional(),
    trackingid: z.string().exactOptional(),
  }),
  header: z.object({ accept: z.string().default('application/json').exactOptional() }),
  response: z.string(),
})

export const getOffersFaresBestfaresHandler = defineHandler({
  query: z.object({
    catalogues: z.string(),
    origin: z.string(),
    destination: z.string(),
    'travel-date': z.string(),
    'trip-duration': z.string(),
    range: z.string(),
    'cabin-class': z.string().exactOptional(),
    country: z.string().exactOptional(),
    trackingid: z.string().exactOptional(),
    'fare-family': z.string().exactOptional(),
  }),
  header: z.object({ accept: z.string() }),
  response: z.string(),
})

export const getOffersFaresDeeplinkHandler = defineHandler({
  query: z.object({
    catalogues: z.string(),
    trackingid: z.string(),
    country: z.string(),
    lang: z.string(),
    origin: z.string().exactOptional(),
    'origin-name': z.string().exactOptional(),
    destination: z.string().exactOptional(),
    'destination-name': z.string().exactOptional(),
    'travel-date': z.string().exactOptional(),
    'return-date': z.string().exactOptional(),
    'cabin-class': z.string().exactOptional(),
    'outbound-segments': z.string().exactOptional(),
    'return-segments': z.string().exactOptional(),
    travelers: z.string().exactOptional(),
    fare: z.string().exactOptional(),
    'net-fare': z.string().exactOptional(),
    'fare-currency': z.string().exactOptional(),
    partnerid: z.string().exactOptional(),
    'encryption-key': z.string().exactOptional(),
  }),
  header: z.object({ accept: z.string() }),
  response: z.string(),
})

export const getOffersFaresDeeplinkFfpHandler = defineHandler({
  query: z.object({
    catalogues: z.string(),
    origin: z.string(),
    destination: z.string(),
    'travel-date': z.string(),
    trackingid: z.string(),
    country: z.string(),
    lang: z.string(),
    'return-date': z.string().exactOptional(),
    'cabin-class': z.string().exactOptional(),
    travelers: z.string().exactOptional(),
    partnerid: z.string().exactOptional(),
    'encryption-key': z.string().exactOptional(),
  }),
  header: z.object({ accept: z.string() }),
  response: z.string(),
})

export const getOffersFaresDeeplinkItcoHandler = defineHandler({
  query: z.object({
    catalogues: z.string(),
    origin: z.string(),
    destination: z.string(),
    'travel-date': z.string(),
    'outbound-segments': z.string(),
    fare: z.string(),
    'fare-currency': z.string(),
    trackingid: z.string(),
    country: z.string(),
    lang: z.string(),
    'return-date': z.string().exactOptional(),
    'cabin-class': z.string().exactOptional(),
    'return-segments': z.string().exactOptional(),
    travelers: z.string().exactOptional(),
    'net-fare': z.string().exactOptional(),
    partnerid: z.string().exactOptional(),
    'encryption-key': z.string().exactOptional(),
  }),
  header: z.object({ accept: z.string() }),
  response: z.string(),
})

export const getOffersFaresFaresHandler = defineHandler({
  query: z.object({
    catalogues: z.string(),
    segments: z.string(),
    carriers: z.string(),
    travelers: z.string().exactOptional(),
    'fare-types': z.string().default('basic').exactOptional(),
  }),
  header: z.object({ accept: z.string() }),
  response: z.string(),
})

export const getOffersFaresLowestfaresHandler = defineHandler({
  query: z.object({
    catalogues: z.string(),
    origin: z.string(),
    destination: z.string(),
    'travel-date': z.string(),
    'return-date': z.string().exactOptional(),
    'cabin-class': z.string().exactOptional(),
    travelers: z.string().exactOptional(),
    'fare-family': z.string().default('basic').exactOptional(),
    country: z.string().exactOptional(),
  }),
  header: z.object({ accept: z.string() }),
  response: z.string(),
})

export const getOffersFaresSubscriptionsHandler = defineHandler({
  query: z.object({
    origin: z.string(),
    destination: z.string(),
    'cabin-class': z.string(),
    'trip-duration': z.string(),
    email: z.string(),
    lang: z.string(),
    country: z.string().exactOptional(),
    trackingid: z.string().exactOptional(),
  }),
  header: z.object({ accept: z.string() }),
  response: z.string(),
})

export const getOffersOndRouteOriginDestinationHandler = defineHandler({
  param: z.object({ origin: z.string(), destination: z.string() }),
  query: z.object({
    catalogues: z.string().default('LH').exactOptional(),
    limit: z.string().exactOptional(),
    offset: z.string().exactOptional(),
  }),
  header: z.object({ accept: z.string() }),
  response: z.string(),
})

export const getOffersOndStatusHandler = defineHandler({
  query: z.object({
    catalogues: z.string().default('LH').exactOptional(),
    'new-routes': z.string().exactOptional(),
    'old-routes': z.string().exactOptional(),
  }),
  header: z.object({ accept: z.string() }),
  response: z.string(),
})

export const getOffersOndTopHandler = defineHandler({
  query: z.object({
    catalogues: z.string().default('LH').exactOptional(),
    origin: z.string().exactOptional(),
  }),
  header: z.object({ accept: z.string() }),
  response: z.string(),
})

export const getOrdersOrdersOrderIDNameHandler = defineHandler({
  param: z.object({ orderID: z.string(), name: z.string() }),
  header: z.object({ accept: z.string() }),
  response: z.string(),
})

export const putPreflightAutocheckinTicketnumberHandler = defineHandler({
  param: z.object({ ticketnumber: z.string() }),
  query: z.object({ emailAddress: z.string() }),
  header: z.object({ accept: z.string() }),
  response: z.string(),
})

export const getPromotionsPriceoffersFlightsOndOriginDestinationHandler = defineHandler({
  param: z.object({ origin: z.string(), destination: z.string() }),
  query: z.object({
    departureDate: z.string(),
    returnDate: z.string(),
    service: z.string().default('amadeusBestPrice').exactOptional(),
  }),
  response: z.string(),
})

export const getReferencesSeatdetailsAircraftCodeCabinCodeHandler = defineHandler({
  param: z.object({ aircraftCode: z.string(), cabinCode: z.string().default('C') }),
  query: z.object({ lang: z.string().exactOptional() }),
  header: z.object({ accept: z.string() }),
  response: z.string(),
})
