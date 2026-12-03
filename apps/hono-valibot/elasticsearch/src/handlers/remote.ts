import { Hono } from 'hono'

export const remoteHandler = new Hono().get('/_remote/info', (c) => { throw new Error('Not implemented') })
