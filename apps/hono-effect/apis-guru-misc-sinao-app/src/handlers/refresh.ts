import { Hono } from 'hono'

export const refreshHandler = new Hono().get('/refresh', (c) => { throw new Error('Not implemented') })
