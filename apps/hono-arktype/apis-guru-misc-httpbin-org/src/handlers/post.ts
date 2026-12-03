import { Hono } from 'hono'

export const postHandler = new Hono().post('/post', (c) => { throw new Error('Not implemented') })
