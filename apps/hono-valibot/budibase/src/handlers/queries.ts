import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ExecuteQuerySchema, NameSearchSchema } from '../components'

export const queriesHandler = new Hono()
  .post(
    '/queries/:queryId',
    sValidator('param', v.object({ queryId: v.string() })),
    sValidator('header', v.object({ 'x-budibase-app-id': v.optional(v.string(), '{{appId}}') })),
    sValidator('json', ExecuteQuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/queries/search',
    sValidator('header', v.object({ 'x-budibase-app-id': v.optional(v.string(), '{{appId}}') })),
    sValidator('json', NameSearchSchema),
    (c) => { throw new Error('Not implemented') },
  )
