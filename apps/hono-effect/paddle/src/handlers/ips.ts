import { Hono } from 'hono'

export const ipsHandler = new Hono().get('/ips', (c) => { throw new Error('Not implemented') })
