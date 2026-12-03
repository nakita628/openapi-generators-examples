import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { HealthInfoSchema } from '../components'

export const healthHandler = new Hono().get(
  '/health',
  describeRoute({
    description:
      "Get the status of Airflow's metadatabase and scheduler. It includes info about\nmetadatabase and last heartbeat of scheduler.\n",
    operationId: 'get_health',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(HealthInfoSchema)) },
        },
        description: 'Success.',
      },
    },
    summary: 'Get instance status',
    tags: ['Monitoring'],
  }),
  (c) => { throw new Error('Not implemented') },
)
