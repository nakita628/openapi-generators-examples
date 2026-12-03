import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { VersionResponseSchema } from '../components'

export const infoHandler = new Hono().get(
  '/info/version',
  describeRoute({
    description: 'Show version info',
    operationId: 'getVersion',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(VersionResponseSchema)),
          },
        },
        description: 'OK',
      },
      '401': { description: 'Unauthorized' },
    },
    security: [{ ApiKeyAuth: [] }],
    summary: 'Show version info',
    tags: ['Info'],
  }),
  (c) => { throw new Error('Not implemented') },
)
