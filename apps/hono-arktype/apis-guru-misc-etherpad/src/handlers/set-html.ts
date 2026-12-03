import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const setHtmlHandler = new Hono()
  .get('/setHTML', sValidator('query', type({ 'padID?': 'string', 'html?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/setHTML', sValidator('query', type({ 'padID?': 'string', 'html?': 'string' })), (c) => { throw new Error('Not implemented') })
