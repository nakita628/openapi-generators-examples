import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const setTextHandler = new Hono()
  .get('/setText', sValidator('query', type({ 'padID?': 'string', 'text?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/setText', sValidator('query', type({ 'padID?': 'string', 'text?': 'string' })), (c) => { throw new Error('Not implemented') })
