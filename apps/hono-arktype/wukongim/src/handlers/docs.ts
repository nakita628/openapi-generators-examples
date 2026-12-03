import { Hono } from 'hono'

export const docsHandler = new Hono()
  .get('/docs', (c) => { throw new Error('Not implemented') })
  .get('/docs/openapi.json', (c) => { throw new Error('Not implemented') })
  .get('/docs/health', (c) => { throw new Error('Not implemented') })
