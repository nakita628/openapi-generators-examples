import { Hono } from 'hono'

export const groupsJsonHandler = new Hono().get('/groups.json', (c) => { throw new Error('Not implemented') })
