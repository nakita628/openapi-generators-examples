import { t, type UnwrapSchema } from 'elysia'

export const IndexPhpModel = {
  previewGetPreviewQuery: t.Object({
    fileId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: -1 })),
    x: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 32 })),
    y: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 32 })),
    a: t.Optional(t.Boolean({ default: false })),
  }),
  previewGetPreviewResponse400: t.Unknown(),
  previewGetPreviewResponse401: t.Object({ message: t.String() }),
  previewGetPreviewResponse404: t.Unknown(),
} as const

export type IndexPhpModel = {
  [k in keyof typeof IndexPhpModel]: UnwrapSchema<(typeof IndexPhpModel)[k]>
}
