import { Hono } from 'hono'

export const imageHandler = new Hono().post('/image/avatar', (c) => { throw new Error('Not implemented') })
