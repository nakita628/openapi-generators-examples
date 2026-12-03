import { t, type UnwrapSchema } from 'elysia'

export const CommentsRemoveReactionModel = {
  commentsRemoveReactionBody: t.Object({
    id: t.String({ format: 'uuid', description: 'Unique identifier for the comment.' }),
    emoji: t.String({ description: 'The native emoji reaction to remove, for example `😄`.' }),
  }),
  commentsRemoveReactionResponse200: t.Object({
    success: t.Optional(t.Boolean({ example: true })),
  }),
  commentsRemoveReactionResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type CommentsRemoveReactionModel = {
  [k in keyof typeof CommentsRemoveReactionModel]: UnwrapSchema<
    (typeof CommentsRemoveReactionModel)[k]
  >
}
