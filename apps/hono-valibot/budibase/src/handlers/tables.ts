import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { RowSchema, TableSchema, RowSearchSchema, NameSearchSchema } from '../components'

export const tablesHandler = new Hono()
  .post(
    '/tables/:tableId/rows',
    sValidator('param', v.object({ tableId: v.string() })),
    sValidator('header', v.object({ 'x-budibase-app-id': v.optional(v.string(), '{{appId}}') })),
    sValidator('json', RowSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tables/:tableId/rows/:rowId',
    sValidator('param', v.object({ tableId: v.string(), rowId: v.string() })),
    sValidator('header', v.object({ 'x-budibase-app-id': v.optional(v.string(), '{{appId}}') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tables/:tableId/rows/:rowId',
    sValidator('param', v.object({ tableId: v.string(), rowId: v.string() })),
    sValidator('header', v.object({ 'x-budibase-app-id': v.optional(v.string(), '{{appId}}') })),
    sValidator('json', RowSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tables/:tableId/rows/:rowId',
    sValidator('param', v.object({ tableId: v.string(), rowId: v.string() })),
    sValidator('header', v.object({ 'x-budibase-app-id': v.optional(v.string(), '{{appId}}') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tables/:tableId/rows/search',
    sValidator('param', v.object({ tableId: v.string() })),
    sValidator('header', v.object({ 'x-budibase-app-id': v.optional(v.string(), '{{appId}}') })),
    sValidator('json', RowSearchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tables',
    sValidator('header', v.object({ 'x-budibase-app-id': v.optional(v.string(), '{{appId}}') })),
    sValidator('json', TableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tables/:tableId',
    sValidator('param', v.object({ tableId: v.string() })),
    sValidator('header', v.object({ 'x-budibase-app-id': v.optional(v.string(), '{{appId}}') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tables/:tableId',
    sValidator('param', v.object({ tableId: v.string() })),
    sValidator('header', v.object({ 'x-budibase-app-id': v.optional(v.string(), '{{appId}}') })),
    sValidator('json', TableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tables/:tableId',
    sValidator('param', v.object({ tableId: v.string() })),
    sValidator('header', v.object({ 'x-budibase-app-id': v.optional(v.string(), '{{appId}}') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tables/search',
    sValidator('header', v.object({ 'x-budibase-app-id': v.optional(v.string(), '{{appId}}') })),
    sValidator('json', NameSearchSchema),
    (c) => { throw new Error('Not implemented') },
  )
