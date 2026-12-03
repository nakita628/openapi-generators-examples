import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const getTextHandler = new Hono()
  .get('/getText', sValidator('query', type({ 'padID?': 'string', 'rev?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/getText', sValidator('query', type({ 'padID?': 'string', 'rev?': 'string' })), (c) => { throw new Error('Not implemented') })
