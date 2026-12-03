import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'
import { DbaasExternalEndpointSchema } from '../components'

export const dbaasExternalEndpointsHandler = new Hono().get(
  '/dbaas-external-endpoints',
  describeRoute({
    tags: ['dbaas'],
    responses: {
      '200': {
        description: '200',
        content: {
          'application/json': {
            schema: resolver(
              type({ 'dbaas-endpoints?': type(DbaasExternalEndpointSchema).array() }),
            ),
          },
        },
      },
    },
    description: '[BETA] List available external endpoints for integrations',
    summary: '',
    operationId: 'list-dbaas-external-endpoints',
  }),
  (c) => { throw new Error('Not implemented') },
)
