import { Hono } from 'hono'

export const configHandler = new Hono()
  .get('/config', (c) => { throw new Error('Not implemented') })
  .get('/config/version', (c) => { throw new Error('Not implemented') })
  .get('/config/storage', (c) => { throw new Error('Not implemented') })
  .get('/config/garbage-collection', (c) => { throw new Error('Not implemented') })
