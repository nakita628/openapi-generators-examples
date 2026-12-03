import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const authHandler = new Hono()
  .get('/Auth/Keys', (c) => { throw new Error('Not implemented') })
  .post('/Auth/Keys', sValidator('query', type({ app: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/Auth/Keys/:key', sValidator('param', type({ key: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/Auth/PasswordResetProviders', (c) => { throw new Error('Not implemented') })
  .get('/Auth/Providers', (c) => { throw new Error('Not implemented') })
