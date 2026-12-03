import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { KeycloakConfigSchema } from '../components'

export const keycloakHandler = new Hono().get(
  '/keycloak/config',
  describeRoute({
    operationId: 'GetKeycloakConfig',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(KeycloakConfigSchema) } },
        description: 'Get current configuration',
      },
    },
    summary: 'Get authentification configuration',
    tags: ['config'],
  }),
  (c) => { throw new Error('Not implemented') },
)
