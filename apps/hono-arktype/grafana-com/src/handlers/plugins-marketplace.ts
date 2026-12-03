import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { RenewMarketplaceLicenseRequestSchema } from '../components'

export const pluginsMarketplaceHandler = new Hono().post(
  '/plugins-marketplace/licenses/renew',
  sValidator('header', type({ 'x-request-id': 'string' })),
  sValidator('json', RenewMarketplaceLicenseRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
