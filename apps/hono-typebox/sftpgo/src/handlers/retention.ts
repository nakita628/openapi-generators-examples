import { Hono } from 'hono'

export const retentionHandler = new Hono().get('/retention/users/checks', (c) => { throw new Error('Not implemented') })
