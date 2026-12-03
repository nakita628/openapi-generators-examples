import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const settingsHandler = new Hono()
  .get('/Settings', sValidator('header', v.object({ 'xero-tenant-id': v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/Settings/TrackingCategories',
    sValidator('header', v.object({ 'xero-tenant-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
