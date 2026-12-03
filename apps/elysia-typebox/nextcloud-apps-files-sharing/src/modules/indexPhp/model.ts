import { t, type UnwrapSchema } from 'elysia'

export const IndexPhpModel = {
  publicPreviewDirectLinkParams: t.Object({ token: t.String() }),
  publicPreviewDirectLinkResponse400: t.Unknown(),
  publicPreviewDirectLinkResponse403: t.Unknown(),
  publicPreviewDirectLinkResponse404: t.Unknown(),
  publicPreviewGetPreviewParams: t.Object({ token: t.String() }),
  publicPreviewGetPreviewQuery: t.Object({
    file: t.Optional(t.String({ default: '' })),
    x: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 32 })),
    y: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 32 })),
    a: t.Optional(t.Boolean({ default: false })),
    mimeFallback: t.Optional(t.Boolean({ default: false })),
  }),
  publicPreviewGetPreviewHeaders: t.Object({ 'x-nc-preview': t.Optional(t.String()) }),
  publicPreviewGetPreviewResponse400: t.Unknown(),
  publicPreviewGetPreviewResponse403: t.Unknown(),
  publicPreviewGetPreviewResponse404: t.Unknown(),
  shareInfoInfoBody: t.Object({
    t: t.String({ description: 'Token of the share' }),
    password: t.Optional(
      t.Union([t.String({ description: 'Password of the share', default: null }), t.Null()]),
    ),
    dir: t.Optional(
      t.Union([
        t.String({ description: 'Subdirectory to get info about', default: null }),
        t.Null(),
      ]),
    ),
    depth: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Maximum depth to get info about',
        default: -1,
      }),
    ),
  }),
  shareInfoInfoResponse403: t.Unknown(),
  shareInfoInfoResponse404: t.Unknown(),
} as const

export type IndexPhpModel = {
  [k in keyof typeof IndexPhpModel]: UnwrapSchema<(typeof IndexPhpModel)[k]>
}
