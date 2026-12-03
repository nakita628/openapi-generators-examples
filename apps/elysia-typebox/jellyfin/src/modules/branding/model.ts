import { t, type UnwrapSchema } from 'elysia'

export const BrandingModel = {
  GetBrandingCssResponse200: t.String(),
  GetBrandingCss_2Response200: t.String(),
  GetSplashscreenQuery: t.Object({
    tag: t.Optional(t.String()),
    format: t.Optional(
      t.UnionEnum(['Bmp', 'Gif', 'Jpg', 'Png', 'Webp', 'Svg'], {
        description: 'Enum ImageOutputFormat.',
        default: undefined,
      }),
    ),
  }),
} as const

export type BrandingModel = {
  [k in keyof typeof BrandingModel]: UnwrapSchema<(typeof BrandingModel)[k]>
}
