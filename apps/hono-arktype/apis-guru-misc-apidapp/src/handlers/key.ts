import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const keyHandler = new Hono()
  .get('/key', sValidator('query', type({ 'token?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/key', (c) => { throw new Error('Not implemented') })
  .options('/key', (c) => { throw new Error('Not implemented') })
  .delete('/key/:key', sValidator('param', type({ key: 'string' })), (c) => { throw new Error('Not implemented') })
  .options('/key/:key', sValidator('param', type({ key: 'string' })), (c) => { throw new Error('Not implemented') })
