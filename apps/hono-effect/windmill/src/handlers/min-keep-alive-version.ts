import { Hono } from 'hono'

export const minKeepAliveVersionHandler = new Hono().get('/min_keep_alive_version', (c) => { throw new Error('Not implemented') })
