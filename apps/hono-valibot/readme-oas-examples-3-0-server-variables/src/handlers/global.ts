import { Hono } from 'hono'

export const globalHandler = new Hono().post('/global', (c) => { throw new Error('Not implemented') })
