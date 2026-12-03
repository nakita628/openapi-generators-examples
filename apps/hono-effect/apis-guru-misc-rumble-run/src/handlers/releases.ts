import { Hono } from 'hono'

export const releasesHandler = new Hono()
  .get('/releases/agent/version', (c) => { throw new Error('Not implemented') })
  .get('/releases/platform/version', (c) => { throw new Error('Not implemented') })
  .get('/releases/scanner/version', (c) => { throw new Error('Not implemented') })
