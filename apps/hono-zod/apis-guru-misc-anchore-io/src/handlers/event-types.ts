import { Hono } from 'hono'

export const eventTypesHandler = new Hono().get('/event_types', (c) => { throw new Error('Not implemented') })
