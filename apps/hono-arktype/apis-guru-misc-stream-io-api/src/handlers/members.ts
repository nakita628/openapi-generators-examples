import { Hono } from 'hono'

export const membersHandler = new Hono().get('/members', (c) => { throw new Error('Not implemented') })
