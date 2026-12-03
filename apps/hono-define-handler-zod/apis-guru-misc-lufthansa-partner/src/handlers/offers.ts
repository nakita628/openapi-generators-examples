import { Hono } from 'hono'
import {
  getOffersFaresAllfaresHandler,
  getOffersFaresBestfaresHandler,
  getOffersFaresDeeplinkHandler,
  getOffersFaresDeeplinkFfpHandler,
  getOffersFaresDeeplinkItcoHandler,
  getOffersFaresFaresHandler,
  getOffersFaresLowestfaresHandler,
  getOffersFaresSubscriptionsHandler,
  getOffersOndRouteOriginDestinationHandler,
  getOffersOndStatusHandler,
  getOffersOndTopHandler,
} from '../routes'

export const offersHandler = new Hono()
  .get(
    '/offers/fares/allfares',
    getOffersFaresAllfaresHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/offers/fares/bestfares',
    getOffersFaresBestfaresHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/offers/fares/deeplink',
    getOffersFaresDeeplinkHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/offers/fares/deeplink/ffp',
    getOffersFaresDeeplinkFfpHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/offers/fares/deeplink/itco',
    getOffersFaresDeeplinkItcoHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/offers/fares/fares',
    getOffersFaresFaresHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/offers/fares/lowestfares',
    getOffersFaresLowestfaresHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/offers/fares/subscriptions',
    getOffersFaresSubscriptionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/offers/ond/route/:origin/:destination',
    getOffersOndRouteOriginDestinationHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/offers/ond/status',
    getOffersOndStatusHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/offers/ond/top',
    getOffersOndTopHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
