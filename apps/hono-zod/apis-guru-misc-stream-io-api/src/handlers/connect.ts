import { Hono } from 'hono'

export const connectHandler = new Hono().get('/connect', (c) => { throw new Error('Not implemented') })
