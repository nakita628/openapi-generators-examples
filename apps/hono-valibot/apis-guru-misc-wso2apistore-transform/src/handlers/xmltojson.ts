import { Hono } from 'hono'

export const xmltojsonHandler = new Hono().post('/xmltojson', (c) => { throw new Error('Not implemented') })
