import { Hono } from 'hono'

export const serviceTypesHandler = new Hono().get('/service_types', (c) => { throw new Error('Not implemented') })
