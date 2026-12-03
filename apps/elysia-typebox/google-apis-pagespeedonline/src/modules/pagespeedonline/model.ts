import { t, type UnwrapSchema } from 'elysia'

export const PagespeedonlineModel = {
  pagespeedonlinePagespeedapiRunpagespeedQuery: t.Object({
    '$.xgafv': t.Optional(t.UnionEnum(['1', '2'], { default: undefined })),
    access_token: t.Optional(t.String()),
    alt: t.Optional(t.UnionEnum(['json', 'media', 'proto'], { default: undefined })),
    callback: t.Optional(t.String()),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean()),
    quotaUser: t.Optional(t.String()),
    upload_protocol: t.Optional(t.String()),
    uploadType: t.Optional(t.String()),
    url: t.String(),
    captchaToken: t.Optional(t.String()),
    category: t.Optional(
      t.Array(
        t.UnionEnum(
          ['CATEGORY_UNSPECIFIED', 'ACCESSIBILITY', 'BEST_PRACTICES', 'PERFORMANCE', 'PWA', 'SEO'],
          { default: undefined },
        ),
      ),
    ),
    locale: t.Optional(t.String()),
    strategy: t.Optional(
      t.UnionEnum(['STRATEGY_UNSPECIFIED', 'DESKTOP', 'MOBILE'], { default: undefined }),
    ),
    utm_campaign: t.Optional(t.String()),
    utm_source: t.Optional(t.String()),
  }),
} as const

export type PagespeedonlineModel = {
  [k in keyof typeof PagespeedonlineModel]: UnwrapSchema<(typeof PagespeedonlineModel)[k]>
}
