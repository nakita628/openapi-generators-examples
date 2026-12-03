import { Hono } from 'hono'

export const licenseHandler = new Hono()
  .get('/license', (c) => { throw new Error('Not implemented') })
  .post('/license/refresh', (c) => { throw new Error('Not implemented') })
