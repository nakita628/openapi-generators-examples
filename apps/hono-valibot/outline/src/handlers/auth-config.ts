import { Hono } from 'hono'

export const authConfigHandler = new Hono().post('/auth.config', (c) => { throw new Error('Not implemented') })
