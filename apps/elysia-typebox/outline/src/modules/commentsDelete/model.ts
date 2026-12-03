import { t, type UnwrapSchema } from 'elysia'

export const CommentsDeleteModel = {
  commentsDeleteBody: t.Object({ id: t.String({ format: 'uuid' }) }),
  commentsDeleteResponse200: t.Object({ success: t.Optional(t.Boolean({ example: true })) }),
  commentsDeleteResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type CommentsDeleteModel = {
  [k in keyof typeof CommentsDeleteModel]: UnwrapSchema<(typeof CommentsDeleteModel)[k]>
}
