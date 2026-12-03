import { Hono } from 'hono'

export const settingsHandler = new Hono().get('/settings', (c) => { throw new Error('Not implemented') })
