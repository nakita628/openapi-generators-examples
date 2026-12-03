import { t, type UnwrapSchema } from 'elysia'

export const ConfigModel = {
  getAppConfigQuery: t.Object({
    include: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'classification',
            'playback',
            'sitemap',
            'navigation',
            'subscription',
            'general',
            'display',
            'i18n',
            'linear',
          ],
          { default: undefined },
        ),
      ),
    ),
    system: t.Optional(t.String()),
    device: t.Optional(t.String({ default: 'web_browser' })),
    sub: t.Optional(t.String()),
    segments: t.Optional(t.Array(t.String())),
    ff: t.Optional(
      t.Array(
        t.UnionEnum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'], { default: undefined }),
      ),
    ),
    lang: t.Optional(t.String()),
  }),
} as const

export type ConfigModel = { [k in keyof typeof ConfigModel]: UnwrapSchema<(typeof ConfigModel)[k]> }
