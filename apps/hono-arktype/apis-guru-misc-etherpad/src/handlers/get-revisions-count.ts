import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const getRevisionsCountHandler = new Hono()
  .get('/getRevisionsCount', sValidator('query', type({ 'padID?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/getRevisionsCount', sValidator('query', type({ 'padID?': 'string' })), (c) => { throw new Error('Not implemented') })
