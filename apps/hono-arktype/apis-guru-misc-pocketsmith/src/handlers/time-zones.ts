import { Hono } from 'hono'

export const timeZonesHandler = new Hono().get('/time_zones', (c) => { throw new Error('Not implemented') })
