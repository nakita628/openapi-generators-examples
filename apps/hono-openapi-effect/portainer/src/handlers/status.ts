import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { SystemStatusSchema } from '../components'

export const statusHandler = new Hono().get(
  '/status',
  describeRoute({
    deprecated: true,
    description:
      'Deprecated: use the `/system/status` endpoint instead.\nRetrieve Portainer status\n**Access policy**: public',
    operationId: 'StatusInspect',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(SystemStatusSchema)) },
        },
      },
    },
    summary: 'Check Portainer status',
    tags: ['status'],
  }),
  (c) => { throw new Error('Not implemented') },
)
