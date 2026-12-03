import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const deleteSessionHandler = new Hono()
  .get('/deleteSession', sValidator('query', type({ 'sessionID?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/deleteSession', sValidator('query', type({ 'sessionID?': 'string' })), (c) => { throw new Error('Not implemented') })
