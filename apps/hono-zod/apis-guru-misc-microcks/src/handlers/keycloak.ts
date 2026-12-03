import { Hono } from 'hono'

export const keycloakHandler = new Hono().get('/keycloak/config', (c) => { throw new Error('Not implemented') })
