import { Hono } from 'hono'

export const ipTxtHandler = new Hono().get('/ip.txt', (c) => { throw new Error('Not implemented') })
