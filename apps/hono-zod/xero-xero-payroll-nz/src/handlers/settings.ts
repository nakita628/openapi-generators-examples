import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const settingsHandler = new Hono()
  .get('/Settings', sValidator('header', z.object({ 'xero-tenant-id': z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/Settings/TrackingCategories',
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
