import { t, type UnwrapSchema } from 'elysia'

export const CommentsAddReactionModel = {
  commentsAddReactionBody: t.Object({
    id: t.String({ format: 'uuid', description: 'Unique identifier for the comment.' }),
    emoji: t.String({ description: 'A native emoji to react with, for example `😄`.' }),
  }),
  commentsAddReactionResponse200: t.Object({ success: t.Optional(t.Boolean({ example: true })) }),
  commentsAddReactionResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type CommentsAddReactionModel = {
  [k in keyof typeof CommentsAddReactionModel]: UnwrapSchema<(typeof CommentsAddReactionModel)[k]>
}
