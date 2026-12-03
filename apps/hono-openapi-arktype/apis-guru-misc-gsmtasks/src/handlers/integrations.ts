import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { IntegrationRequestSchema } from '../components'

export const integrationsHandler = new Hono().post(
  '/integrations/',
  describeRoute({
    operationId: 'integrations_create',
    responses: {
      '201': {
        content: {
          'application/json; version=2.4.13': { schema: resolver(IntegrationRequestSchema) },
          'application/xlsx; version=2.4.13': { schema: resolver(IntegrationRequestSchema) },
        },
        description: '',
      },
    },
    security: [{ tokenAuth: [] }],
    tags: ['integrations'],
  }),
  validator('query', type({ 'format?': "'json' | 'xlsx'" })),
  validator('json', IntegrationRequestSchema),
  validator('form', IntegrationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
