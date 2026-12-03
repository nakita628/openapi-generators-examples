import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { RenewMarketplaceLicenseRequestSchema } from '../components'

export const pluginsMarketplaceHandler = new Hono().post(
  '/plugins-marketplace/licenses/renew',
  sValidator('header', z.object({ 'x-request-id': z.string() })),
  sValidator('json', RenewMarketplaceLicenseRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
