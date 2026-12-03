import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const getSessionInfoHandler = new Hono()
  .get('/getSessionInfo', sValidator('query', type({ 'sessionID?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/getSessionInfo', sValidator('query', type({ 'sessionID?': 'string' })), (c) => { throw new Error('Not implemented') })
