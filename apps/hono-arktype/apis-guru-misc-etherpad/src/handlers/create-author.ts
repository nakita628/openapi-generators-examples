import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const createAuthorHandler = new Hono()
  .get('/createAuthor', sValidator('query', type({ 'name?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/createAuthor', sValidator('query', type({ 'name?': 'string' })), (c) => { throw new Error('Not implemented') })
