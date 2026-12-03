import { Hono } from 'hono'

export const surveysHandler = new Hono().get('/surveys/', (c) => { throw new Error('Not implemented') })
