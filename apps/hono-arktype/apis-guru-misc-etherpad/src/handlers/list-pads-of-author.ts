import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const listPadsOfAuthorHandler = new Hono()
  .get('/listPadsOfAuthor', sValidator('query', type({ 'authorID?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/listPadsOfAuthor', sValidator('query', type({ 'authorID?': 'string' })), (c) => { throw new Error('Not implemented') })
