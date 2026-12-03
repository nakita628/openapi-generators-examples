import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const offersHandler = new Hono()
  .get(
    '/offers/lounges/:location',
    describeRoute({
      description: 'Lounge information',
      operationId: 'OffersLoungesByLocationGet',
      responses: {
        '200': { content: { 'application/json': { schema: resolver(type({})) } }, description: '' },
      },
      security: [{ auth: [] }],
      summary: 'Lounges',
      tags: ['Offers'],
    }),
    validator('param', type({ location: 'string' })),
    validator('query', type({ 'cabinClass?': 'string', 'tierCode?': 'string', 'lang?': 'string' })),
    validator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/seatmaps/:flightNumber/:origin/:destination/:date/:cabinClass',
    describeRoute({
      description: 'Cabin layout and seat characteristics.',
      operationId: 'OffersSeatmapsDestinationDateCabinClassByFlightNumberAndOriginGet',
      responses: {
        '200': { content: { 'application/json': { schema: resolver(type({})) } }, description: '' },
      },
      security: [{ auth: [] }],
      summary: 'Seat Maps',
      tags: ['Offers'],
    }),
    validator(
      'param',
      type({
        flightNumber: 'string',
        origin: 'string',
        destination: 'string',
        date: 'string',
        cabinClass: 'string',
      }),
    ),
    validator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
