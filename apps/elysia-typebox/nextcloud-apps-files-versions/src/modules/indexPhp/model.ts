import { t, type UnwrapSchema } from 'elysia'

export const IndexPhpModel = {
  previewGetPreviewQuery: t.Object({
    file: t.Optional(t.String({ default: '' })),
    x: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 44 })),
    y: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 44 })),
    version: t.Optional(t.String({ default: '' })),
    mimeFallback: t.Optional(t.Boolean({ default: false })),
  }),
  previewGetPreviewResponse400: t.Unknown(),
  previewGetPreviewResponse401: t.Object({ message: t.String() }),
  previewGetPreviewResponse404: t.Unknown(),
} as const

export type IndexPhpModel = {
  [k in keyof typeof IndexPhpModel]: UnwrapSchema<(typeof IndexPhpModel)[k]>
}
