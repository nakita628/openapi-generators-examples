import { Hono } from 'hono'

export const implementationHandler = new Hono().get('/implementation', (c) => { throw new Error('Not implemented') })
