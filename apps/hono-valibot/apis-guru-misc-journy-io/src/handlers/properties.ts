import { Hono } from 'hono'

export const propertiesHandler = new Hono()
  .get('/properties/accounts', (c) => { throw new Error('Not implemented') })
  .get('/properties/users', (c) => { throw new Error('Not implemented') })
