import { Hono } from 'hono'

export const supportedTimezonesHandler = new Hono().get('/supported_timezones', (c) => { throw new Error('Not implemented') })
