import { Hono } from 'hono'

export const accountsHandler = new Hono().get('/accounts', (c) => { throw new Error('Not implemented') })
