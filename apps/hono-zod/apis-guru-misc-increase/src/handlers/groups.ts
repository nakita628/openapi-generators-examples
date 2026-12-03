import { Hono } from 'hono'

export const groupsHandler = new Hono().get('/groups/current', (c) => { throw new Error('Not implemented') })
