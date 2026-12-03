import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ClientErrorSchema, EnterpriseConfigurationSchema } from '../components'

export const enterpriseConfigurationsHandler = new Hono().get(
  '/enterprise_configurations/:enterprise_id',
  describeRoute({
    operationId: 'get_enterprise_configurations_id_v2025.0',
    summary: 'Get enterprise configuration',
    description: 'Retrieves the configuration for an enterprise.',
    responses: {
      '200': {
        description: 'Returns the enterprise configuration.',
        content: { 'application/json': { schema: resolver(EnterpriseConfigurationSchema) } },
      },
      default: {
        description: 'An unexpected client error.',
        content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
      },
    },
    tags: ['Enterprise Configurations'],
  }),
  validator('param', type({ enterprise_id: 'string' })),
  validator(
    'query',
    type({
      categories: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  ),
  validator('header', type({ 'box-version': "'2025.0'" })),
  (c) => { throw new Error('Not implemented') },
)
