import { Elysia } from 'elysia'
import { OffersModel } from './model'

export const offers = new Elysia()
  .get('/offers/lounges/:location', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: OffersModel.OffersLoungesByLocationGetParams,
    query: OffersModel.OffersLoungesByLocationGetQuery,
    headers: OffersModel.OffersLoungesByLocationGetHeaders,
    response: { 200: OffersModel.OffersLoungesByLocationGetResponse200 },
    detail: {
      tags: ['Offers'],
      summary: 'Lounges',
      description: 'Lounge information',
      operationId: 'OffersLoungesByLocationGet',
      security: [{ auth: [] }],
    },
  })
  .get(
    '/offers/seatmaps/:flightNumber/:origin/:destination/:date/:cabinClass',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OffersModel.OffersSeatmapsDestinationDateCabinClassByFlightNumberAndOriginGetParams,
      headers: OffersModel.OffersSeatmapsDestinationDateCabinClassByFlightNumberAndOriginGetHeaders,
      response: {
        200: OffersModel.OffersSeatmapsDestinationDateCabinClassByFlightNumberAndOriginGetResponse200,
      },
      detail: {
        tags: ['Offers'],
        summary: 'Seat Maps',
        description: 'Cabin layout and seat characteristics.',
        operationId: 'OffersSeatmapsDestinationDateCabinClassByFlightNumberAndOriginGet',
        security: [{ auth: [] }],
      },
    },
  )
