import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { RenewMarketplaceLicenseRequestSchema } from '../components'

export const pluginsMarketplaceHandler = new Hono().post(
  '/plugins-marketplace/licenses/renew',
  sValidator('header', v.object({ 'x-request-id': v.string() })),
  sValidator('json', RenewMarketplaceLicenseRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
