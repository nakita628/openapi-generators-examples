import { Hono } from 'hono'

export const infoHandler = new Hono().get('/info/version', (c) => { throw new Error('Not implemented') })
