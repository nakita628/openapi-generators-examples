import { Hono } from 'hono'

export const userHandler = new Hono().get('/user', (c) => { throw new Error('Not implemented') })
