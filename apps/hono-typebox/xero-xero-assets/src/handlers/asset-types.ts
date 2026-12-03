import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { AssetTypeSchema } from '../components'

export const assetTypesHandler = new Hono()
  .get(
    '/AssetTypes',
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/AssetTypes',
    tbValidator(
      'header',
      Type.Object({
        'xero-tenant-id': Type.String(),
        'idempotency-key': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', AssetTypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
