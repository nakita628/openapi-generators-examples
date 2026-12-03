import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { RowSchema, TableSchema, RowSearchSchema, NameSearchSchema } from '../components'

export const tablesHandler = new Hono()
  .post(
    '/tables/:tableId/rows',
    sValidator('param', type({ tableId: 'string' })),
    sValidator('header', type({ 'x-budibase-app-id': 'string' })),
    sValidator('json', RowSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tables/:tableId/rows/:rowId',
    sValidator('param', type({ tableId: 'string', rowId: 'string' })),
    sValidator('header', type({ 'x-budibase-app-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tables/:tableId/rows/:rowId',
    sValidator('param', type({ tableId: 'string', rowId: 'string' })),
    sValidator('header', type({ 'x-budibase-app-id': 'string' })),
    sValidator('json', RowSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tables/:tableId/rows/:rowId',
    sValidator('param', type({ tableId: 'string', rowId: 'string' })),
    sValidator('header', type({ 'x-budibase-app-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tables/:tableId/rows/search',
    sValidator('param', type({ tableId: 'string' })),
    sValidator('header', type({ 'x-budibase-app-id': 'string' })),
    sValidator('json', RowSearchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tables',
    sValidator('header', type({ 'x-budibase-app-id': 'string' })),
    sValidator('json', TableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tables/:tableId',
    sValidator('param', type({ tableId: 'string' })),
    sValidator('header', type({ 'x-budibase-app-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tables/:tableId',
    sValidator('param', type({ tableId: 'string' })),
    sValidator('header', type({ 'x-budibase-app-id': 'string' })),
    sValidator('json', TableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tables/:tableId',
    sValidator('param', type({ tableId: 'string' })),
    sValidator('header', type({ 'x-budibase-app-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tables/search',
    sValidator('header', type({ 'x-budibase-app-id': 'string' })),
    sValidator('json', NameSearchSchema),
    (c) => { throw new Error('Not implemented') },
  )
