import { Hono } from 'hono'

export const dbaasExternalEndpointsHandler = new Hono().get('/dbaas-external-endpoints', (c) => { throw new Error('Not implemented') })
