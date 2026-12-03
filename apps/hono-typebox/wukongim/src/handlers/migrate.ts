import { Hono } from 'hono'

export const migrateHandler = new Hono().get('/migrate/result', (c) => { throw new Error('Not implemented') })
