import { Hono } from 'hono'

export const xSamplesLanguagesHandler = new Hono()
  .get('/x-samples-languages', (c) => { throw new Error('Not implemented') })
  .post('/x-samples-languages', (c) => { throw new Error('Not implemented') })
