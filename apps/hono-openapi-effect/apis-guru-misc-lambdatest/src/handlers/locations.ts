import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { AccessDeniedSchema, LocationsSchema } from '../components'

export const locationsHandler = new Hono().get(
  '/locations',
  describeRoute({
    description: 'Fetch list of available Geolocations',
    operationId: 'Locations',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(LocationsSchema)) },
        },
        description: 'successful operation',
      },
      '401': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(AccessDeniedSchema)) },
        },
        description: 'Access denied. Auth error.',
      },
    },
    security: [{ basicAuth: [] }],
    summary: 'Fetch Locations',
    tags: ['Get Locations'],
  }),
  (c) => { throw new Error('Not implemented') },
)
