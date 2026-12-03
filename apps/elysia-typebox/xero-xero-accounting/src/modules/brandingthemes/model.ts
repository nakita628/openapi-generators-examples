import { t, type UnwrapSchema } from 'elysia'

export const BrandingthemesModel = {
  getBrandingThemesHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  getBrandingThemeParams: t.Object({ BrandingThemeID: t.String({ format: 'uuid' }) }),
  getBrandingThemeHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  getBrandingThemePaymentServicesParams: t.Object({
    BrandingThemeID: t.String({ format: 'uuid' }),
  }),
  getBrandingThemePaymentServicesHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  createBrandingThemePaymentServicesParams: t.Object({
    BrandingThemeID: t.String({ format: 'uuid' }),
  }),
  createBrandingThemePaymentServicesHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
} as const

export type BrandingthemesModel = {
  [k in keyof typeof BrandingthemesModel]: UnwrapSchema<(typeof BrandingthemesModel)[k]>
}
