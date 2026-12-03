import { Hono } from 'hono'

export const oplHandler = new Hono().post('/opl/syntax/check', (c) => { throw new Error('Not implemented') })
