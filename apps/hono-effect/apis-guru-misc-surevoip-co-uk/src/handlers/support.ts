import { Hono } from 'hono'

export const supportHandler = new Hono().post('/support/echo', (c) => { throw new Error('Not implemented') })
