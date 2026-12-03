import { Hono } from 'hono'

export const seerHandler = new Hono().get('/seer/models/', (c) => { throw new Error('Not implemented') })
