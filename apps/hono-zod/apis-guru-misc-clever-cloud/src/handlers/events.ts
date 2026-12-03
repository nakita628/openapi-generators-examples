import { Hono } from 'hono'

export const eventsHandler = new Hono().get('/events/event-socket', (c) => { throw new Error('Not implemented') })
