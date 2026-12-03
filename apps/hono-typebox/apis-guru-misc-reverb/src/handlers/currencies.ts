import { Hono } from 'hono'

export const currenciesHandler = new Hono()
  .get('/currencies/display', (c) => { throw new Error('Not implemented') })
  .get('/currencies/listing', (c) => { throw new Error('Not implemented') })
