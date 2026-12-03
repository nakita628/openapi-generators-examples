import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const offersRouter = t.router({
  getOffersFaresAllfares: t.procedure
    .input(
      type({
        catalogues: 'string',
        origin: 'string',
        destination: 'string',
        'travel-date': 'string',
        'return-date?': 'string',
        'cabin-class?': 'string',
        'travelers?': 'string',
        'fare-family?': 'string',
        'trackingid?': 'string',
      }),
    )
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOffersFaresBestfares: t.procedure
    .input(
      type({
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
      }),
    )
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOffersFaresDeeplink: t.procedure
    .input(
      type({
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
      }),
    )
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOffersFaresDeeplinkFfp: t.procedure
    .input(
      type({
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
      }),
    )
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOffersFaresDeeplinkItco: t.procedure
    .input(
      type({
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
      }),
    )
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOffersFaresFares: t.procedure
    .input(
      type({
        catalogues: 'string',
        segments: 'string',
        carriers: 'string',
        'travelers?': 'string',
        'fare-types?': 'string',
      }),
    )
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOffersFaresLowestfares: t.procedure
    .input(
      type({
        catalogues: 'string',
        origin: 'string',
        destination: 'string',
        'travel-date': 'string',
        'return-date?': 'string',
        'cabin-class?': 'string',
        'travelers?': 'string',
        'fare-family?': 'string',
        'country?': 'string',
      }),
    )
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOffersFaresSubscriptions: t.procedure
    .input(
      type({
        origin: 'string',
        destination: 'string',
        'cabin-class': 'string',
        'trip-duration': 'string',
        email: 'string',
        lang: 'string',
        'country?': 'string',
        'trackingid?': 'string',
      }),
    )
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOffersOndRouteOriginDestination: t.procedure
    .input(
      type({
        origin: 'string',
        destination: 'string',
        'catalogues?': 'string',
        'limit?': 'string',
        'offset?': 'string',
      }),
    )
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOffersOndStatus: t.procedure
    .input(type({ 'catalogues?': 'string', 'new-routes?': 'string', 'old-routes?': 'string' }))
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOffersOndTop: t.procedure
    .input(type({ 'catalogues?': 'string', 'origin?': 'string' }))
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
