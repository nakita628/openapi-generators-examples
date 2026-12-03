import { Hono } from 'hono'

export const smsHandler = new Hono().get('/sms', (c) => { throw new Error('Not implemented') })
