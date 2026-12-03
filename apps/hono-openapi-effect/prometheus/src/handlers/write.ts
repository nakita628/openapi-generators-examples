import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorSchema } from '../components'

export const writeHandler = new Hono().post(
  '/write',
  describeRoute({
    tags: ['remote'],
    summary: 'Remote write endpoint',
    description:
      'Prometheus remote write endpoint for sending metrics. Accepts Protocol Buffer encoded write requests.',
    operationId: 'remoteWrite',
    responses: {
      '204': { description: 'No Content' },
      default: {
        description: 'Error',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
