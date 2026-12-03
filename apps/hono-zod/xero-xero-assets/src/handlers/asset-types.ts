import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { AssetTypeSchema } from '../components'

export const assetTypesHandler = new Hono()
  .get('/AssetTypes', sValidator('header', z.object({ 'xero-tenant-id': z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/AssetTypes',
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', AssetTypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
