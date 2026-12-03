import { Hono } from 'hono'

export const integrationsHandler = new Hono().get('/integrations/token', (c) => { throw new Error('Not implemented') })
