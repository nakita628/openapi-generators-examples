import { Hono } from 'hono'

export const presetsHandler = new Hono().get('/presets', (c) => { throw new Error('Not implemented') })
