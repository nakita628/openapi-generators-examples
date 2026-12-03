import { Hono } from 'hono'

export const logoutHandler = new Hono().post('/logout', (c) => { throw new Error('Not implemented') })
