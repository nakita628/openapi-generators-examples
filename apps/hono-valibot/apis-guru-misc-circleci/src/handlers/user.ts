import { Hono } from 'hono'

export const userHandler = new Hono().post('/user/heroku-key', (c) => { throw new Error('Not implemented') })
