import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const apiHandler = new Hono()
  .get('/api/v1/cloud-plugin', sValidator('query', v.object({ input: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/api/v1/llm-api', sValidator('query', v.object({ input: v.string() })), (c) => { throw new Error('Not implemented') })
