import { Hono } from 'hono'

export const timezonesHandler = new Hono().get('/timezones', (c) => { throw new Error('Not implemented') })
