import { Hono } from 'hono'

export const serversHandler = new Hono().get('/servers', (c) => { throw new Error('Not implemented') })
