import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const gitignoreHandler = new Hono()
  .get('/gitignore/templates', (c) => { throw new Error('Not implemented') })
  .get('/gitignore/templates/:name', sValidator('param', type({ name: 'string' })), (c) => { throw new Error('Not implemented') })
