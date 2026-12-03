import { Hono } from 'hono'
import {
  getBrandingThemesHandler,
  getBrandingThemesBrandingThemeIDHandler,
  getBrandingThemesBrandingThemeIDPaymentServicesHandler,
  postBrandingThemesBrandingThemeIDPaymentServicesHandler,
} from '../routes'

export const brandingThemesHandler = new Hono()
  .get(
    '/BrandingThemes',
    getBrandingThemesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/BrandingThemes/:BrandingThemeID',
    getBrandingThemesBrandingThemeIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/BrandingThemes/:BrandingThemeID/PaymentServices',
    getBrandingThemesBrandingThemeIDPaymentServicesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/BrandingThemes/:BrandingThemeID/PaymentServices',
    postBrandingThemesBrandingThemeIDPaymentServicesHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
