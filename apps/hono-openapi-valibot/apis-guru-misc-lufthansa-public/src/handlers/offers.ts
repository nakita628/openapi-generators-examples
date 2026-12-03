import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const offersHandler = new Hono()
  .get(
    '/offers/lounges/:location',
    describeRoute({
      description: 'Lounge information',
      operationId: 'OffersLoungesByLocationGet',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.object({})) } },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'Lounges',
      tags: ['Offers'],
    }),
    validator('param', v.object({ location: v.string() })),
    validator(
      'query',
      v.partial(v.object({ cabinClass: v.string(), tierCode: v.string(), lang: v.string() })),
    ),
    validator('header', v.object({ accept: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/seatmaps/:flightNumber/:origin/:destination/:date/:cabinClass',
    describeRoute({
      description: 'Cabin layout and seat characteristics.',
      operationId: 'OffersSeatmapsDestinationDateCabinClassByFlightNumberAndOriginGet',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.object({})) } },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'Seat Maps',
      tags: ['Offers'],
    }),
    validator(
      'param',
      v.object({
        flightNumber: v.string(),
        origin: v.string(),
        destination: v.string(),
        date: v.string(),
        cabinClass: v.string(),
      }),
    ),
    validator('header', v.object({ accept: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
