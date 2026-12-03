import { Hono } from 'hono'

export const ogHandler = new Hono().get('/og', (c) => { throw new Error('Not implemented') })
