import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const formsHandler = new Hono()
  .get('/forms', sValidator('query', v.partial(v.object({ query: v.string() }))), (c) => { throw new Error('Not implemented') })
  .get('/forms/:form_name', sValidator('param', v.object({ form_name: v.string() })), (c) => { throw new Error('Not implemented') })
