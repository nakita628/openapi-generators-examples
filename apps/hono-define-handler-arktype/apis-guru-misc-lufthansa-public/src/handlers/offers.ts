import { Hono } from 'hono'
import {
  getOffersLoungesLocationHandler,
  getOffersSeatmapsFlightNumberOriginDestinationDateCabinClassHandler,
} from '../routes'

export const offersHandler = new Hono()
  .get(
    '/offers/lounges/:location',
    getOffersLoungesLocationHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/offers/seatmaps/:flightNumber/:origin/:destination/:date/:cabinClass',
    getOffersSeatmapsFlightNumberOriginDestinationDateCabinClassHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
