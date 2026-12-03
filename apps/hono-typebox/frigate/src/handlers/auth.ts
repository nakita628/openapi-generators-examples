import { Hono } from 'hono'

export const authHandler = new Hono()
  .get('/auth/first_time_login', (c) => { throw new Error('Not implemented') })
  .get('/auth', (c) => { throw new Error('Not implemented') })
