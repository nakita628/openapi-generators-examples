import { Hono } from 'hono'

export const dbHandler = new Hono().get('/db/nodes', (c) => { throw new Error('Not implemented') })
