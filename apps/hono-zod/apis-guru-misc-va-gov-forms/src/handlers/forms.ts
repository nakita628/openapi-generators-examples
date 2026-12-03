import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const formsHandler = new Hono()
  .get('/forms', sValidator('query', z.object({ query: z.string().exactOptional() })), (c) => { throw new Error('Not implemented') })
  .get('/forms/:form_name', sValidator('param', z.object({ form_name: z.string() })), (c) => { throw new Error('Not implemented') })
