import { Hono } from 'hono'

export const reloadconfigHandler = new Hono().get('/reloadconfig', (c) => { throw new Error('Not implemented') })
