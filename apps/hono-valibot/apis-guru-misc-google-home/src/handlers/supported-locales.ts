import { Hono } from 'hono'

export const supportedLocalesHandler = new Hono().get('/supported_locales', (c) => { throw new Error('Not implemented') })
