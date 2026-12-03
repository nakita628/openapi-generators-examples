import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const keycloakHandler = new Hono().get(
  '/keycloak',
  describeRoute({
    description: 'serves keycloak config',
    operationId: 'keycloak_list',
    responses: { '200': { description: '' } },
    tags: ['keycloak'],
  }),
  (c) => { throw new Error('Not implemented') },
)
