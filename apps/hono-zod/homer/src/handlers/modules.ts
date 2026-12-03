import { Hono } from 'hono'

export const modulesHandler = new Hono().get('/modules', (c) => { throw new Error('Not implemented') })
