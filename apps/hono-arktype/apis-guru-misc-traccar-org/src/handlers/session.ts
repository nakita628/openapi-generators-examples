import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const sessionHandler = new Hono()
  .get('/session', sValidator('query', type({ 'token?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/session', sValidator('form', type({ email: 'string', password: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/session', (c) => { throw new Error('Not implemented') })
