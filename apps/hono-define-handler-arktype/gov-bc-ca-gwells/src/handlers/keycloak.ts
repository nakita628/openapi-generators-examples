import { Hono } from 'hono'
import { getKeycloakHandler } from '../routes'

export const keycloakHandler = new Hono().get(
  '/keycloak',
  getKeycloakHandler(async (c) => { throw new Error('Not implemented') }),
)
