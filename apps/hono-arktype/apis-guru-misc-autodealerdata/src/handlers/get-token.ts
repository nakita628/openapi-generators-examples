import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const getTokenHandler = new Hono()
  .get('/getToken', sValidator('query', type({ apiID: 'string', apiKey: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/getToken', sValidator('query', type({ apiID: 'string', apiKey: 'string' })), (c) => { throw new Error('Not implemented') })
