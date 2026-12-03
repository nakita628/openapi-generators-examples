import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const listAuthorsOfPadHandler = new Hono()
  .get('/listAuthorsOfPad', sValidator('query', type({ 'padID?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/listAuthorsOfPad', sValidator('query', type({ 'padID?': 'string' })), (c) => { throw new Error('Not implemented') })
