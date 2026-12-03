import { Hono } from 'hono'

export const privilegeHandler = new Hono().get('/privilege', (c) => { throw new Error('Not implemented') })
