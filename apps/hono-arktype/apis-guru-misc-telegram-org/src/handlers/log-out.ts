import { Hono } from 'hono'

export const logOutHandler = new Hono().post('/logOut', (c) => { throw new Error('Not implemented') })
