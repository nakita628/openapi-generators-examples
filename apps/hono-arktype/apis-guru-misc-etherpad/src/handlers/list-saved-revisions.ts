import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const listSavedRevisionsHandler = new Hono()
  .get('/listSavedRevisions', sValidator('query', type({ 'padID?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/listSavedRevisions', sValidator('query', type({ 'padID?': 'string' })), (c) => { throw new Error('Not implemented') })
