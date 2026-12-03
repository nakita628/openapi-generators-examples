import { t, type UnwrapSchema } from 'elysia'

export const BrandingModel = {
  GetBrandingCssResponse200: t.String(),
  GetBrandingCss_2Response200: t.String(),
} as const

export type BrandingModel = {
  [k in keyof typeof BrandingModel]: UnwrapSchema<(typeof BrandingModel)[k]>
}
