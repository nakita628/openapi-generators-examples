import { Hono } from 'hono'

export const eventTypesHandler = new Hono().get('/event-types', (c) => { throw new Error('Not implemented') })
