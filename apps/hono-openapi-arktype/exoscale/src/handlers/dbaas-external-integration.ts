import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DbaasExternalIntegrationSchema } from '../components'

export const dbaasExternalIntegrationHandler = new Hono().get(
  '/dbaas-external-integration/:integration-id',
  describeRoute({
    tags: ['dbaas'],
    responses: {
      '200': {
        description: '200',
        content: { 'application/json': { schema: resolver(DbaasExternalIntegrationSchema) } },
      },
    },
    description: '[BETA] Get a DBaaS external integration',
    summary: '',
    operationId: 'get-dbaas-external-integration',
  }),
  validator('param', type({ 'integration-id': 'string.uuid' })),
  (c) => { throw new Error('Not implemented') },
)
