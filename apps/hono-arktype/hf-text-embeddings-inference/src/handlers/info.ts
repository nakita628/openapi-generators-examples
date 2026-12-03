import { Hono } from 'hono'

export const infoHandler = new Hono().get('/info', (c) => { throw new Error('Not implemented') })
