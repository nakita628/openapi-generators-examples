import { Hono } from 'hono'

export const mockHandler = new Hono()
  .post('/mock/fail', (c) => { throw new Error('Not implemented') })
  .post('/mock/mirror-body', (c) => { throw new Error('Not implemented') })
