import { Hono } from 'hono'

export const usersHandler = new Hono().get('/users/me', (c) => { throw new Error('Not implemented') }).get('/users/me/stats', (c) => { throw new Error('Not implemented') })
