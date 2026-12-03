import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('param', v.object({ enterprise_id: v.string() })),
  validator(
    'query',
    v.object({
      categories: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  validator('header', v.object({ 'box-version': v.literal('2025.0') })),
  (c) => { throw new Error('Not implemented') },
)
