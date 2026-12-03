import { Hono } from 'hono'

export const aliasesHandler = new Hono().get('/aliases', (c) => { throw new Error('Not implemented') })
