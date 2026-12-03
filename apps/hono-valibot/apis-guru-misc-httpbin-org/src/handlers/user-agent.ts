import { Hono } from 'hono'

export const userAgentHandler = new Hono().get('/user-agent', (c) => { throw new Error('Not implemented') })
