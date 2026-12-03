import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const getLastEditedHandler = new Hono()
  .get('/getLastEdited', sValidator('query', type({ 'padID?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/getLastEdited', sValidator('query', type({ 'padID?': 'string' })), (c) => { throw new Error('Not implemented') })
