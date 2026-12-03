import { Hono } from 'hono'

export const getWebhookInfoHandler = new Hono().post('/getWebhookInfo', (c) => { throw new Error('Not implemented') })
