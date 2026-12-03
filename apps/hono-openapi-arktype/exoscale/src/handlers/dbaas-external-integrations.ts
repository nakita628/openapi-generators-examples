import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DbaasExternalIntegrationSchema, DbaasServiceNameSchema } from '../components'

export const dbaasExternalIntegrationsHandler = new Hono().get(
  '/dbaas-external-integrations/:service-name',
  describeRoute({
    tags: ['dbaas'],
    responses: {
      '200': {
        description: '200',
        content: {
          'application/json': {
            schema: resolver(
              type({ 'external-integrations?': type(DbaasExternalIntegrationSchema).array() }),
            ),
          },
        },
      },
    },
    description: '[BETA] List all DBaaS connections between services and external endpoints',
    summary: '',
    operationId: 'list-dbaas-external-integrations',
  }),
  validator('param', type({ 'service-name': DbaasServiceNameSchema })),
  (c) => { throw new Error('Not implemented') },
)
