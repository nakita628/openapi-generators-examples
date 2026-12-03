import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const getPublicStatusHandler = new Hono()
  .get('/getPublicStatus', sValidator('query', type({ 'padID?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/getPublicStatus', sValidator('query', type({ 'padID?': 'string' })), (c) => { throw new Error('Not implemented') })
