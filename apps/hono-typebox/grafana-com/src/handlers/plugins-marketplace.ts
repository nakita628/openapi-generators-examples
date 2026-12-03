import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { RenewMarketplaceLicenseRequestSchema } from '../components'

export const pluginsMarketplaceHandler = new Hono().post(
  '/plugins-marketplace/licenses/renew',
  tbValidator('header', Type.Object({ 'x-request-id': Type.String() })),
  tbValidator('json', RenewMarketplaceLicenseRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
