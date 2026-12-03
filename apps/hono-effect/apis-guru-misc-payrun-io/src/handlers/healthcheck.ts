import { Hono } from 'hono'

export const healthcheckHandler = new Hono().get('/Healthcheck', (c) => { throw new Error('Not implemented') })
