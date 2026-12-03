import { Hono } from 'hono'

export const echoHandler = new Hono().options('/echo', (c) => { throw new Error('Not implemented') })
