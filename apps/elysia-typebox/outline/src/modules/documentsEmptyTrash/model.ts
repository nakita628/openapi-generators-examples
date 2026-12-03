import { t, type UnwrapSchema } from 'elysia'

export const DocumentsEmptyTrashModel = {
  documentsEmptyTrashResponse200: t.Object({ success: t.Optional(t.Boolean({ example: true })) }),
  documentsEmptyTrashResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type DocumentsEmptyTrashModel = {
  [k in keyof typeof DocumentsEmptyTrashModel]: UnwrapSchema<(typeof DocumentsEmptyTrashModel)[k]>
}
