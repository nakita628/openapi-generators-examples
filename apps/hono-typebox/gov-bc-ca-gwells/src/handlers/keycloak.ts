import { Hono } from 'hono'

export const keycloakHandler = new Hono().get('/keycloak', (c) => { throw new Error('Not implemented') })
