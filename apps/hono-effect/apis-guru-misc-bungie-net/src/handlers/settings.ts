import { Hono } from 'hono'

export const settingsHandler = new Hono().get('/Settings/', (c) => { throw new Error('Not implemented') })
