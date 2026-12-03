import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const listSessionsOfAuthorHandler = new Hono()
  .get('/listSessionsOfAuthor', sValidator('query', type({ 'authorID?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/listSessionsOfAuthor', sValidator('query', type({ 'authorID?': 'string' })), (c) => { throw new Error('Not implemented') })
