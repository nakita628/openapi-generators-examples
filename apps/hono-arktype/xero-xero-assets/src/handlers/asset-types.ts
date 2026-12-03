import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AssetTypeSchema } from '../components'

export const assetTypesHandler = new Hono()
  .get('/AssetTypes', sValidator('header', type({ 'xero-tenant-id': 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/AssetTypes',
    sValidator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
    sValidator('json', AssetTypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
