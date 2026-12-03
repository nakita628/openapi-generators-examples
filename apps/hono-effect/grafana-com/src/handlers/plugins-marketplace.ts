import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { RenewMarketplaceLicenseRequestSchema } from '../components'

export const pluginsMarketplaceHandler = new Hono().post(
  '/plugins-marketplace/licenses/renew',
  sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ 'x-request-id': Schema.String }))),
  sValidator('json', Schema.toStandardSchemaV1(RenewMarketplaceLicenseRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
