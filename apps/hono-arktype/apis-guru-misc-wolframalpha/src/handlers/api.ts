import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const apiHandler = new Hono()
  .get('/api/v1/cloud-plugin', sValidator('query', type({ input: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/v1/llm-api', sValidator('query', type({ input: 'string' })), (c) => { throw new Error('Not implemented') })
