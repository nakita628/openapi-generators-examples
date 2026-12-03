import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { CapabilitiesSchema, InternalErrorResponse, UnauthorizedResponse } from '../components'

export const capabilitiesHandler = new Hono().get(
  '/capabilities',
  describeRoute({
    operationId: 'getCapabilities',
    tags: ['server'],
    summary: 'List implemented capability modules',
    description:
      'The capability modules this server implements. Any valid grant may read it, whatever its scopes.',
    security: [{ bearerAuth: [] }],
    responses: {
      '200': {
        description: 'Implemented modules.',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(CapabilitiesSchema)) },
        },
      },
      '401': UnauthorizedResponse,
      '500': InternalErrorResponse,
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
