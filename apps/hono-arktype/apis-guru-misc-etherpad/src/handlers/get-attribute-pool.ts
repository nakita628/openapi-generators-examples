import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const getAttributePoolHandler = new Hono()
  .get('/getAttributePool', sValidator('query', type({ 'padID?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/getAttributePool', sValidator('query', type({ 'padID?': 'string' })), (c) => { throw new Error('Not implemented') })
