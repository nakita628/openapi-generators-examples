import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { RowSchema, TableSchema, RowSearchSchema, NameSearchSchema } from '../components'

export const tablesHandler = new Hono()
  .post(
    '/tables/:tableId/rows',
    sValidator('param', z.object({ tableId: z.string() })),
    sValidator('header', z.object({ 'x-budibase-app-id': z.string().default('{{appId}}') })),
    sValidator('json', RowSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tables/:tableId/rows/:rowId',
    sValidator('param', z.object({ tableId: z.string(), rowId: z.string() })),
    sValidator('header', z.object({ 'x-budibase-app-id': z.string().default('{{appId}}') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tables/:tableId/rows/:rowId',
    sValidator('param', z.object({ tableId: z.string(), rowId: z.string() })),
    sValidator('header', z.object({ 'x-budibase-app-id': z.string().default('{{appId}}') })),
    sValidator('json', RowSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tables/:tableId/rows/:rowId',
    sValidator('param', z.object({ tableId: z.string(), rowId: z.string() })),
    sValidator('header', z.object({ 'x-budibase-app-id': z.string().default('{{appId}}') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tables/:tableId/rows/search',
    sValidator('param', z.object({ tableId: z.string() })),
    sValidator('header', z.object({ 'x-budibase-app-id': z.string().default('{{appId}}') })),
    sValidator('json', RowSearchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tables',
    sValidator('header', z.object({ 'x-budibase-app-id': z.string().default('{{appId}}') })),
    sValidator('json', TableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tables/:tableId',
    sValidator('param', z.object({ tableId: z.string() })),
    sValidator('header', z.object({ 'x-budibase-app-id': z.string().default('{{appId}}') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tables/:tableId',
    sValidator('param', z.object({ tableId: z.string() })),
    sValidator('header', z.object({ 'x-budibase-app-id': z.string().default('{{appId}}') })),
    sValidator('json', TableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tables/:tableId',
    sValidator('param', z.object({ tableId: z.string() })),
    sValidator('header', z.object({ 'x-budibase-app-id': z.string().default('{{appId}}') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tables/search',
    sValidator('header', z.object({ 'x-budibase-app-id': z.string().default('{{appId}}') })),
    sValidator('json', NameSearchSchema),
    (c) => { throw new Error('Not implemented') },
  )
