import { Hono } from 'hono'

export const authHandler = new Hono()
  .post('/auth/login', (c) => { throw new Error('Not implemented') })
  .get('/auth/logout', (c) => { throw new Error('Not implemented') })
  .post('/auth/refresh', (c) => { throw new Error('Not implemented') })
  .post('/auth/password-reset-email', (c) => { throw new Error('Not implemented') })
  .post('/auth/password-reset', (c) => { throw new Error('Not implemented') })
  .post('/auth/ldap/login', (c) => { throw new Error('Not implemented') })
