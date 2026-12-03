import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.partial(
                v.object({ 'external-integrations': v.array(DbaasExternalIntegrationSchema) }),
              ),
            ),
          },
        },
      },
    },
    description: '[BETA] List all DBaaS connections between services and external endpoints',
    summary: '',
    operationId: 'list-dbaas-external-integrations',
  }),
  validator('param', v.object({ 'service-name': DbaasServiceNameSchema })),
  (c) => { throw new Error('Not implemented') },
)
