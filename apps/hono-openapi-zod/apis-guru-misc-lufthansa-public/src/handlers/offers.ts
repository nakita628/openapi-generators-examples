import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const offersHandler = new Hono()
  .get(
    '/offers/lounges/:location',
    describeRoute({
      description: 'Lounge information',
      operationId: 'OffersLoungesByLocationGet',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.object({})) } },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'Lounges',
      tags: ['Offers'],
    }),
    validator('param', z.object({ location: z.string() })),
    validator(
      'query',
      z.object({
        cabinClass: z.string().exactOptional(),
        tierCode: z.string().exactOptional(),
        lang: z.string().exactOptional(),
      }),
    ),
    validator('header', z.object({ accept: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/seatmaps/:flightNumber/:origin/:destination/:date/:cabinClass',
    describeRoute({
      description: 'Cabin layout and seat characteristics.',
      operationId: 'OffersSeatmapsDestinationDateCabinClassByFlightNumberAndOriginGet',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.object({})) } },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'Seat Maps',
      tags: ['Offers'],
    }),
    validator(
      'param',
      z.object({
        flightNumber: z.string(),
        origin: z.string(),
        destination: z.string(),
        date: z.string(),
        cabinClass: z.string(),
      }),
    ),
    validator('header', z.object({ accept: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
