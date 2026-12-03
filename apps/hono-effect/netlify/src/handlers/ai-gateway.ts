import { Hono } from 'hono'

export const aiGatewayHandler = new Hono().get('/ai-gateway/providers', (c) => { throw new Error('Not implemented') })
