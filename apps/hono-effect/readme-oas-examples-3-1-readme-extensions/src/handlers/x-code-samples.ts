import { Hono } from 'hono'

export const xCodeSamplesHandler = new Hono()
  .get('/x-code-samples', (c) => { throw new Error('Not implemented') })
  .post('/x-code-samples', (c) => { throw new Error('Not implemented') })
