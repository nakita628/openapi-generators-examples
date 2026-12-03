import { Hono } from 'hono'

export const healthcheckHandler = new Hono().get('/healthcheck', (c) => { throw new Error('Not implemented') })
