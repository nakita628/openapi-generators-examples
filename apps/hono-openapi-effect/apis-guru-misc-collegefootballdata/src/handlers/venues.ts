import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { VenueSchema } from '../components'

export const venuesHandler = new Hono().get(
  '/venues',
  describeRoute({
    description: 'Venues',
    operationId: 'getVenues',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.Array(VenueSchema))),
          },
        },
        description: 'successful operation',
      },
      '400': { description: 'error' },
    },
    summary: 'Arena and venue information',
    tags: ['venues'],
  }),
  (c) => { throw new Error('Not implemented') },
)
