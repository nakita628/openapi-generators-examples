import { Elysia } from 'elysia'
import { KeycloakConfigSchema } from '../../components/schemas'
import { KeycloakModel } from './model'

export const keycloak = new Elysia()
  .model({ KeycloakConfig: KeycloakConfigSchema })
  .get('/keycloak/config', () => { throw new Error('Not implemented') }, {
    response: { 200: 'KeycloakConfig' },
    detail: {
      tags: ['config'],
      summary: 'Get authentification configuration',
      operationId: 'GetKeycloakConfig',
    },
  })
