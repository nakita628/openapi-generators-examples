import { Hono } from 'hono'

export const motdHandler = new Hono().get('/motd', (c) => { throw new Error('Not implemented') })
