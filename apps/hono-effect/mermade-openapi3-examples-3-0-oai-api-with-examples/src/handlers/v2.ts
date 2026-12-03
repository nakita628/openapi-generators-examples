import { Hono } from 'hono'

export const v2Handler = new Hono().get('/v2', (c) => { throw new Error('Not implemented') })
