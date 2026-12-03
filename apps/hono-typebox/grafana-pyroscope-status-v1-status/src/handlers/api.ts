import { Hono } from 'hono'

export const apiHandler = new Hono()
  .get('/api/v1/status/buildinfo', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/status/config', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/status/config/default', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/status/config/diff', (c) => { throw new Error('Not implemented') })
