import { Hono } from 'hono'

export const newHandler = new Hono()
  .get('/new/apikey', (c) => { throw new Error('Not implemented') })
  .get('/new/group', (c) => { throw new Error('Not implemented') })
  .get('/new/service', (c) => { throw new Error('Not implemented') })
