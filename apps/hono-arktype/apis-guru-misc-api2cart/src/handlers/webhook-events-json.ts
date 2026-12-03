import { Hono } from 'hono'

export const webhookEventsJsonHandler = new Hono().get('/webhook.events.json', (c) => { throw new Error('Not implemented') })
