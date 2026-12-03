import { t, type UnwrapSchema } from 'elysia'
import { CommentSchema, PolicySchema } from '../../components/schemas'

export const CommentsUnresolveModel = {
  commentsUnresolveBody: t.Object({
    id: t.String({ format: 'uuid', description: 'Unique identifier for the comment.' }),
  }),
  commentsUnresolveResponse200: t.Object({
    data: t.Optional(CommentSchema),
    policies: t.Optional(t.Array(PolicySchema)),
  }),
  commentsUnresolveResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type CommentsUnresolveModel = {
  [k in keyof typeof CommentsUnresolveModel]: UnwrapSchema<(typeof CommentsUnresolveModel)[k]>
}
