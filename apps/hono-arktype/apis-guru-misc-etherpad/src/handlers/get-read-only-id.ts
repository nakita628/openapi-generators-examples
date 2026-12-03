import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const getReadOnlyIdHandler = new Hono()
  .get('/getReadOnlyID', sValidator('query', type({ 'padID?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/getReadOnlyID', sValidator('query', type({ 'padID?': 'string' })), (c) => { throw new Error('Not implemented') })
