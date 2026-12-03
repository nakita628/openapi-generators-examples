import { Hono } from 'hono'

export const citiesHandler = new Hono()
  .get('/cities/drillers/', (c) => { throw new Error('Not implemented') })
  .get('/cities/installers/', (c) => { throw new Error('Not implemented') })
