import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { AssetTypeSchema } from '../components'

export const assetTypesHandler = new Hono()
  .get('/AssetTypes', sValidator('header', v.object({ 'xero-tenant-id': v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/AssetTypes',
    sValidator(
      'header',
      v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
    ),
    sValidator('json', AssetTypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
