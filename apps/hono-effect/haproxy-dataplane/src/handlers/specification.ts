import { Hono } from 'hono'

export const specificationHandler = new Hono().get('/specification', (c) => { throw new Error('Not implemented') })
