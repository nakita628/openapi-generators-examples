import { Hono } from 'hono'

export const usageHandler = new Hono().get('/usage', (c) => { throw new Error('Not implemented') })
