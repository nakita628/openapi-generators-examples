import { t, type UnwrapSchema } from 'elysia'

export const SelectedMultipleModel = {
  getSelectedMultipleQuery: t.Object({
    selectors: t.Optional(t.Array(t.String())),
    url: t.String(),
    headers: t.Optional(t.Record(t.String(), t.String())),
    timeout: t.Optional(t.Integer({ minimum: 1, maximum: 30000, default: 10000 })),
    js: t.Optional(t.Boolean({ default: true })),
    js_timeout: t.Optional(t.Integer({ minimum: 1, maximum: 20000, default: 2000 })),
    proxy: t.Optional(t.UnionEnum(['datacenter', 'residential'], { default: 'datacenter' })),
    country: t.Optional(
      t.UnionEnum(['us', 'gb', 'de', 'it', 'fr', 'ca', 'es', 'ru', 'jp', 'kr'], { default: 'us' }),
    ),
    device: t.Optional(t.UnionEnum(['desktop', 'mobile', 'tablet'], { default: 'desktop' })),
    error_on_404: t.Optional(t.Boolean({ default: false })),
    error_on_redirect: t.Optional(t.Boolean({ default: false })),
  }),
} as const

export type SelectedMultipleModel = {
  [k in keyof typeof SelectedMultipleModel]: UnwrapSchema<(typeof SelectedMultipleModel)[k]>
}
