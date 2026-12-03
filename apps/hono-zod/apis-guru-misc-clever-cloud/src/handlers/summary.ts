import { Hono } from 'hono'

export const summaryHandler = new Hono().get('/summary', (c) => { throw new Error('Not implemented') })
