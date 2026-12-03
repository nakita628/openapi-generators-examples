import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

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
  param: { '~standard': type({ searchID: 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string' })['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const getOffersFaresAllfaresHandler = defineHandler({
  query: {
    '~standard': type({
      catalogues: 'string',
      origin: 'string',
      destination: 'string',
      'travel-date': 'string',
      'return-date?': 'string',
      'cabin-class?': 'string',
      'travelers?': 'string',
      'fare-family?': 'string',
      'trackingid?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'accept?': 'string' })['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const getOffersFaresBestfaresHandler = defineHandler({
  query: {
    '~standard': type({
      catalogues: 'string',
      origin: 'string',
      destination: 'string',
      'travel-date': 'string',
      'trip-duration': 'string',
      range: 'string',
      'cabin-class?': 'string',
      'country?': 'string',
      'trackingid?': 'string',
      'fare-family?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ accept: 'string' })['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const getOffersFaresDeeplinkHandler = defineHandler({
  query: {
    '~standard': type({
      catalogues: 'string',
      trackingid: 'string',
      country: 'string',
      lang: 'string',
      'origin?': 'string',
      'origin-name?': 'string',
      'destination?': 'string',
      'destination-name?': 'string',
      'travel-date?': 'string',
      'return-date?': 'string',
      'cabin-class?': 'string',
      'outbound-segments?': 'string',
      'return-segments?': 'string',
      'travelers?': 'string',
      'fare?': 'string',
      'net-fare?': 'string',
      'fare-currency?': 'string',
      'partnerid?': 'string',
      'encryption-key?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ accept: 'string' })['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const getOffersFaresDeeplinkFfpHandler = defineHandler({
  query: {
    '~standard': type({
      catalogues: 'string',
      origin: 'string',
      destination: 'string',
      'travel-date': 'string',
      trackingid: 'string',
      country: 'string',
      lang: 'string',
      'return-date?': 'string',
      'cabin-class?': 'string',
      'travelers?': 'string',
      'partnerid?': 'string',
      'encryption-key?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ accept: 'string' })['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const getOffersFaresDeeplinkItcoHandler = defineHandler({
  query: {
    '~standard': type({
      catalogues: 'string',
      origin: 'string',
      destination: 'string',
      'travel-date': 'string',
      'outbound-segments': 'string',
      fare: 'string',
      'fare-currency': 'string',
      trackingid: 'string',
      country: 'string',
      lang: 'string',
      'return-date?': 'string',
      'cabin-class?': 'string',
      'return-segments?': 'string',
      'travelers?': 'string',
      'net-fare?': 'string',
      'partnerid?': 'string',
      'encryption-key?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ accept: 'string' })['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const getOffersFaresFaresHandler = defineHandler({
  query: {
    '~standard': type({
      catalogues: 'string',
      segments: 'string',
      carriers: 'string',
      'travelers?': 'string',
      'fare-types?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ accept: 'string' })['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const getOffersFaresLowestfaresHandler = defineHandler({
  query: {
    '~standard': type({
      catalogues: 'string',
      origin: 'string',
      destination: 'string',
      'travel-date': 'string',
      'return-date?': 'string',
      'cabin-class?': 'string',
      'travelers?': 'string',
      'fare-family?': 'string',
      'country?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ accept: 'string' })['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const getOffersFaresSubscriptionsHandler = defineHandler({
  query: {
    '~standard': type({
      origin: 'string',
      destination: 'string',
      'cabin-class': 'string',
      'trip-duration': 'string',
      email: 'string',
      lang: 'string',
      'country?': 'string',
      'trackingid?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ accept: 'string' })['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const getOffersOndRouteOriginDestinationHandler = defineHandler({
  param: { '~standard': type({ origin: 'string', destination: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'catalogues?': 'string', 'limit?': 'string', 'offset?': 'string' })[
      '~standard'
    ],
  },
  header: { '~standard': type({ accept: 'string' })['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const getOffersOndStatusHandler = defineHandler({
  query: {
    '~standard': type({
      'catalogues?': 'string',
      'new-routes?': 'string',
      'old-routes?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ accept: 'string' })['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const getOffersOndTopHandler = defineHandler({
  query: { '~standard': type({ 'catalogues?': 'string', 'origin?': 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string' })['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const getOrdersOrdersOrderIDNameHandler = defineHandler({
  param: { '~standard': type({ orderID: 'string', name: 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string' })['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const putPreflightAutocheckinTicketnumberHandler = defineHandler({
  param: { '~standard': type({ ticketnumber: 'string' })['~standard'] },
  query: { '~standard': type({ emailAddress: 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string' })['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const getPromotionsPriceoffersFlightsOndOriginDestinationHandler = defineHandler({
  param: { '~standard': type({ origin: 'string', destination: 'string' })['~standard'] },
  query: {
    '~standard': type({ departureDate: 'string', returnDate: 'string', 'service?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const getReferencesSeatdetailsAircraftCodeCabinCodeHandler = defineHandler({
  param: { '~standard': type({ aircraftCode: 'string', cabinCode: 'string' })['~standard'] },
  query: { '~standard': type({ 'lang?': 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string' })['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})
