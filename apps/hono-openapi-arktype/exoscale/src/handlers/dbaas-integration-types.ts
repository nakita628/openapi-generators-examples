import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'
import { DbaasIntegrationTypeSchema } from '../components'

export const dbaasIntegrationTypesHandler = new Hono().get(
  '/dbaas-integration-types',
  describeRoute({
    tags: ['dbaas'],
    responses: {
      '200': {
        description: '200',
        content: {
          'application/json': {
            schema: resolver(
              type({ 'dbaas-integration-types?': type(DbaasIntegrationTypeSchema).array() }),
            ),
          },
        },
      },
    },
    description: '[BETA] Get DBaaS integration types',
    summary: '',
    operationId: 'list-dbaas-integration-types',
  }),
  (c) => { throw new Error('Not implemented') },
)
