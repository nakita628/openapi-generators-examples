import { Hono } from 'hono'

export const namespacesHandler = new Hono().get('/namespaces', (c) => { throw new Error('Not implemented') })
