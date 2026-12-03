import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { TesServiceInfoSchema } from '../components'

export const serviceInfoHandler = new Hono().get(
  '/service-info',
  describeRoute({
    tags: ['TaskService'],
    summary: 'GetServiceInfo',
    description:
      'Provides information about the service, this structure is based on the\nstandardized GA4GH service info structure. In addition, this endpoint\nwill also provide information about customized storage endpoints offered\nby the TES server.',
    operationId: 'GetServiceInfo',
    responses: {
      '200': {
        description: '',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(TesServiceInfoSchema)) },
        },
      },
    },
    security: [{ BearerAuth: [] }, { BasicAuth: [] }],
  }),
  (c) => { throw new Error('Not implemented') },
)
