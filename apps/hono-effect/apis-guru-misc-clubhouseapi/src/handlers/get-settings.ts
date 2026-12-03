import { Hono } from 'hono'

export const getSettingsHandler = new Hono().get('/get_settings', (c) => { throw new Error('Not implemented') })
