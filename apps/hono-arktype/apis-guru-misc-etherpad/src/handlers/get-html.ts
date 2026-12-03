import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const getHtmlHandler = new Hono()
  .get('/getHTML', sValidator('query', type({ 'padID?': 'string', 'rev?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/getHTML', sValidator('query', type({ 'padID?': 'string', 'rev?': 'string' })), (c) => { throw new Error('Not implemented') })
