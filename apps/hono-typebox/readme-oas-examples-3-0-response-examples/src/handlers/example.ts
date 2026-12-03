import { Hono } from 'hono'

export const exampleHandler = new Hono().get('/example', (c) => { throw new Error('Not implemented') })
