import { Hono } from 'hono'

export const getAvailableLocalesHandler = new Hono().get('/GetAvailableLocales/', (c) => { throw new Error('Not implemented') })
