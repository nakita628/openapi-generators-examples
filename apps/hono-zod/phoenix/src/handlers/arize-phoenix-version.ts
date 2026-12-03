import { Hono } from 'hono'

export const arizePhoenixVersionHandler = new Hono().get('/arize_phoenix_version', (c) => { throw new Error('Not implemented') })
