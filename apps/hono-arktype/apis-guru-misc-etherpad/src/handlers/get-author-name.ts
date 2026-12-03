import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const getAuthorNameHandler = new Hono()
  .get('/getAuthorName', sValidator('query', type({ 'authorID?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/getAuthorName', sValidator('query', type({ 'authorID?': 'string' })), (c) => { throw new Error('Not implemented') })
