import { Hono } from 'hono'

export const logoutHandler = new Hono().get('/logout', (c) => { throw new Error('Not implemented') })
