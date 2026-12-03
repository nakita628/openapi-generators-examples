import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const deletePadHandler = new Hono()
  .get('/deletePad', sValidator('query', type({ 'padID?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/deletePad', sValidator('query', type({ 'padID?': 'string' })), (c) => { throw new Error('Not implemented') })
