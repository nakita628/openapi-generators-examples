import { Hono } from 'hono'

export const sslHandler = new Hono().get('/_ssl/certificates', (c) => { throw new Error('Not implemented') })
