import { Elysia, t } from 'elysia'
import { KeycloakModel } from './model'

export const keycloak = new Elysia().get('/keycloak', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['keycloak'],
    description: 'serves keycloak config',
    operationId: 'keycloak_list',
  },
})
