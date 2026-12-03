import { Hono } from 'hono'

export const actionsHandler = new Hono().get('/actions/', (c) => { throw new Error('Not implemented') })
