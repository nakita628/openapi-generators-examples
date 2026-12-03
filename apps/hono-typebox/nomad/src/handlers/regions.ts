import { Hono } from 'hono'

export const regionsHandler = new Hono().get('/regions', (c) => { throw new Error('Not implemented') })
