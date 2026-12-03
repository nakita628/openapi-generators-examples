import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const formsHandler = new Hono()
  .get('/forms', sValidator('query', type({ 'query?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/forms/:form_name', sValidator('param', type({ form_name: 'string' })), (c) => { throw new Error('Not implemented') })
