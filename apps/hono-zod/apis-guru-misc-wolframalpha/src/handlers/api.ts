import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const apiHandler = new Hono()
  .get('/api/v1/cloud-plugin', sValidator('query', z.object({ input: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/api/v1/llm-api', sValidator('query', z.object({ input: z.string() })), (c) => { throw new Error('Not implemented') })
