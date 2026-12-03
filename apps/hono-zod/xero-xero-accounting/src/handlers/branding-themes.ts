import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PaymentServicesSchema } from '../components'

export const brandingThemesHandler = new Hono()
  .get(
    '/BrandingThemes',
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/BrandingThemes/:BrandingThemeID',
    sValidator('param', z.object({ BrandingThemeID: z.uuid() })),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/BrandingThemes/:BrandingThemeID/PaymentServices',
    sValidator('param', z.object({ BrandingThemeID: z.uuid() })),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/BrandingThemes/:BrandingThemeID/PaymentServices',
    sValidator('param', z.object({ BrandingThemeID: z.uuid() })),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', PaymentServicesSchema),
    (c) => { throw new Error('Not implemented') },
  )
