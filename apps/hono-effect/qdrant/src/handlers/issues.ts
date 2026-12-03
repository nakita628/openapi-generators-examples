import { Hono } from 'hono'

export const issuesHandler = new Hono().get('/issues', (c) => { throw new Error('Not implemented') }).delete('/issues', (c) => { throw new Error('Not implemented') })
