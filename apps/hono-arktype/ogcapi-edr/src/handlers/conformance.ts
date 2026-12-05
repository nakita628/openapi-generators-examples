import { Hono } from 'hono'

export const conformanceHandler = new Hono().get('/conformance', (c) => { throw new Error('Not implemented') })
