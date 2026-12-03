import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { RowSearchSchema, NameSearchSchema, ViewSchema } from '../components'

export const viewsHandler = new Hono()
  .post(
    '/views',
    sValidator('header', v.object({ 'x-budibase-app-id': v.optional(v.string(), '{{appId}}') })),
    sValidator('json', ViewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/views/:viewId',
    sValidator('param', v.object({ viewId: v.string() })),
    sValidator('header', v.object({ 'x-budibase-app-id': v.optional(v.string(), '{{appId}}') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/views/:viewId',
    sValidator('param', v.object({ viewId: v.string() })),
    sValidator('header', v.object({ 'x-budibase-app-id': v.optional(v.string(), '{{appId}}') })),
    sValidator('json', ViewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/views/:viewId',
    sValidator('param', v.object({ viewId: v.string() })),
    sValidator('header', v.object({ 'x-budibase-app-id': v.optional(v.string(), '{{appId}}') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/views/search',
    sValidator('header', v.object({ 'x-budibase-app-id': v.optional(v.string(), '{{appId}}') })),
    sValidator('json', NameSearchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/views/:viewId/rows/search',
    sValidator('param', v.object({ viewId: v.string() })),
    sValidator('header', v.object({ 'x-budibase-app-id': v.optional(v.string(), '{{appId}}') })),
    sValidator('json', RowSearchSchema),
    (c) => { throw new Error('Not implemented') },
  )
