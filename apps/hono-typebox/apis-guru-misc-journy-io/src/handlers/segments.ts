import { Hono } from 'hono'

export const segmentsHandler = new Hono()
  .get('/segments/accounts', (c) => { throw new Error('Not implemented') })
  .get('/segments/users', (c) => { throw new Error('Not implemented') })
