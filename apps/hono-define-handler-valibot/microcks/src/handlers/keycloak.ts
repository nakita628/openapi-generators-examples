import { Hono } from 'hono'
import { getKeycloakConfigHandler } from '../routes'

export const keycloakHandler = new Hono().get(
  '/keycloak/config',
  getKeycloakConfigHandler(async (c) => { throw new Error('Not implemented') }),
)
