import { Hono } from 'hono'

export const authInfoHandler = new Hono().post('/auth.info', (c) => { throw new Error('Not implemented') })
