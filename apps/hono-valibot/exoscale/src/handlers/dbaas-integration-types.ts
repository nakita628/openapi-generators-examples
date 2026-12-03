import { Hono } from 'hono'

export const dbaasIntegrationTypesHandler = new Hono().get('/dbaas-integration-types', (c) => { throw new Error('Not implemented') })
