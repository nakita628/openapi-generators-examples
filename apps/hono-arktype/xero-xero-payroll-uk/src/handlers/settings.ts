import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const settingsHandler = new Hono()
  .get('/Settings', sValidator('header', type({ 'xero-tenant-id': 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/Settings/trackingCategories',
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
