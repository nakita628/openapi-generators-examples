import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { ErrorSchema, IntegrationsTokenSchema } from '../components'

export const integrationsHandler = new Hono().get(
  '/integrations/token',
  describeRoute({
    description: "Generate a new access token for MotaWord's integrations service",
    operationId: 'getIntegrationsToken',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(IntegrationsTokenSchema) } },
        description: 'Token',
      },
      '403': {
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
        description: 'IntegrationsNotEnabled',
      },
    },
    summary: "Generate a new access token for MotaWord's integrations service",
    tags: ['Integrations'],
  }),
  (c) => { throw new Error('Not implemented') },
)
