import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const getSavedRevisionsCountHandler = new Hono()
  .get('/getSavedRevisionsCount', sValidator('query', type({ 'padID?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/getSavedRevisionsCount', sValidator('query', type({ 'padID?': 'string' })), (c) => { throw new Error('Not implemented') })
