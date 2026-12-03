import { Hono } from 'hono'

export const profileHandler = new Hono()
  .get('/profile', (c) => { throw new Error('Not implemented') })
  .get('/profile/active', (c) => { throw new Error('Not implemented') })
