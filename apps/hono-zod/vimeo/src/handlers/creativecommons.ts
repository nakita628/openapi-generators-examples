import { Hono } from 'hono'

export const creativecommonsHandler = new Hono().get('/creativecommons', (c) => { throw new Error('Not implemented') })
