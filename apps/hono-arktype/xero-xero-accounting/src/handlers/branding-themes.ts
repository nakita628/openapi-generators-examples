import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PaymentServicesSchema } from '../components'

export const brandingThemesHandler = new Hono()
  .get('/BrandingThemes', sValidator('header', type({ 'xero-tenant-id': 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/BrandingThemes/:BrandingThemeID',
    sValidator('param', type({ BrandingThemeID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/BrandingThemes/:BrandingThemeID/PaymentServices',
    sValidator('param', type({ BrandingThemeID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/BrandingThemes/:BrandingThemeID/PaymentServices',
    sValidator('param', type({ BrandingThemeID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
    sValidator('json', PaymentServicesSchema),
    (c) => { throw new Error('Not implemented') },
  )
