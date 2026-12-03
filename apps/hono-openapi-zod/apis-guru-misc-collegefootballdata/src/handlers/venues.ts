import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'
import { VenueSchema } from '../components'

export const venuesHandler = new Hono().get(
  '/venues',
  describeRoute({
    description: 'Venues',
    operationId: 'getVenues',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(z.array(VenueSchema)) } },
        description: 'successful operation',
      },
      '400': { description: 'error' },
    },
    summary: 'Arena and venue information',
    tags: ['venues'],
  }),
  (c) => { throw new Error('Not implemented') },
)
