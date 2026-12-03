import { Hono } from 'hono'

export const loggedoutHandler = new Hono().get('/loggedout', (c) => { throw new Error('Not implemented') })
