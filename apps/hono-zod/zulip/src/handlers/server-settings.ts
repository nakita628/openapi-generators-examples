import { Hono } from 'hono'

export const serverSettingsHandler = new Hono().get('/server_settings', (c) => { throw new Error('Not implemented') })
