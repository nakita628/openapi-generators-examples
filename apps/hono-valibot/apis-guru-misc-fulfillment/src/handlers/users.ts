import { Hono } from 'hono'

export const usersHandler = new Hono().get('/users/me', (c) => { throw new Error('Not implemented') })
