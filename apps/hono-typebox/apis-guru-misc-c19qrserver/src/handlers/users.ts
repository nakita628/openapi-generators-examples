import { Hono } from 'hono'

export const usersHandler = new Hono().get('/users', (c) => { throw new Error('Not implemented') })
