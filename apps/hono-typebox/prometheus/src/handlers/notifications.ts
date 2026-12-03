import { Hono } from 'hono'

export const notificationsHandler = new Hono().get('/notifications', (c) => { throw new Error('Not implemented') })
