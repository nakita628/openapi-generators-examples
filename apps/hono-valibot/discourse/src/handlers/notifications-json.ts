import { Hono } from 'hono'

export const notificationsJsonHandler = new Hono().get('/notifications.json', (c) => { throw new Error('Not implemented') })
