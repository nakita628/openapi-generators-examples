import { Hono } from 'hono'

export const statusHandler = new Hono().get('/status/', (c) => { throw new Error('Not implemented') })
