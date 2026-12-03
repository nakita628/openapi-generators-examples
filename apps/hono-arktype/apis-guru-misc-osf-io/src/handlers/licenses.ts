import { Hono } from 'hono'

export const licensesHandler = new Hono().get('/licenses/', (c) => { throw new Error('Not implemented') })
