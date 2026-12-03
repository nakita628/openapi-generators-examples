import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { RowSearchSchema, NameSearchSchema, ViewSchema } from '../components'

export const viewsHandler = new Hono()
  .post(
    '/views',
    sValidator('header', type({ 'x-budibase-app-id': 'string' })),
    sValidator('json', ViewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/views/:viewId',
    sValidator('param', type({ viewId: 'string' })),
    sValidator('header', type({ 'x-budibase-app-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/views/:viewId',
    sValidator('param', type({ viewId: 'string' })),
    sValidator('header', type({ 'x-budibase-app-id': 'string' })),
    sValidator('json', ViewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/views/:viewId',
    sValidator('param', type({ viewId: 'string' })),
    sValidator('header', type({ 'x-budibase-app-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/views/search',
    sValidator('header', type({ 'x-budibase-app-id': 'string' })),
    sValidator('json', NameSearchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/views/:viewId/rows/search',
    sValidator('param', type({ viewId: 'string' })),
    sValidator('header', type({ 'x-budibase-app-id': 'string' })),
    sValidator('json', RowSearchSchema),
    (c) => { throw new Error('Not implemented') },
  )
