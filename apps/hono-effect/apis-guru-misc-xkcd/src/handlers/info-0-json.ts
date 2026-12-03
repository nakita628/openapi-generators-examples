import { Hono } from 'hono'

export const info0JsonHandler = new Hono().get('/info.0.json', (c) => { throw new Error('Not implemented') })
