import { Hono } from 'hono'

export const clientIpHandler = new Hono().get('/client_ip', (c) => { throw new Error('Not implemented') })
