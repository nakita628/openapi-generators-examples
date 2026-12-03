import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { RowSearchSchema, NameSearchSchema, ViewSchema } from '../components'

export const viewsHandler = new Hono()
  .post(
    '/views',
    sValidator('header', z.object({ 'x-budibase-app-id': z.string().default('{{appId}}') })),
    sValidator('json', ViewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/views/:viewId',
    sValidator('param', z.object({ viewId: z.string() })),
    sValidator('header', z.object({ 'x-budibase-app-id': z.string().default('{{appId}}') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/views/:viewId',
    sValidator('param', z.object({ viewId: z.string() })),
    sValidator('header', z.object({ 'x-budibase-app-id': z.string().default('{{appId}}') })),
    sValidator('json', ViewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/views/:viewId',
    sValidator('param', z.object({ viewId: z.string() })),
    sValidator('header', z.object({ 'x-budibase-app-id': z.string().default('{{appId}}') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/views/search',
    sValidator('header', z.object({ 'x-budibase-app-id': z.string().default('{{appId}}') })),
    sValidator('json', NameSearchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/views/:viewId/rows/search',
    sValidator('param', z.object({ viewId: z.string() })),
    sValidator('header', z.object({ 'x-budibase-app-id': z.string().default('{{appId}}') })),
    sValidator('json', RowSearchSchema),
    (c) => { throw new Error('Not implemented') },
  )
