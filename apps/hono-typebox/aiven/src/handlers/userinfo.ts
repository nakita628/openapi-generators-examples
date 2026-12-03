import { Hono } from 'hono'

export const userinfoHandler = new Hono().get('/userinfo', (c) => { throw new Error('Not implemented') })
