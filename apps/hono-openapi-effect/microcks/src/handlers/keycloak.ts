import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { KeycloakConfigSchema } from '../components'

export const keycloakHandler = new Hono().get(
  '/keycloak/config',
  describeRoute({
    tags: ['config'],
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(KeycloakConfigSchema)) },
        },
        description: 'Get current configuration',
      },
    },
    operationId: 'GetKeycloakConfig',
    summary: 'Get authentification configuration',
  }),
  (c) => { throw new Error('Not implemented') },
)
