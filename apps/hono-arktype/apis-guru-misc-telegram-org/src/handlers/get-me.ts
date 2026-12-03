import { Hono } from 'hono'

export const getMeHandler = new Hono().post('/getMe', (c) => { throw new Error('Not implemented') })
