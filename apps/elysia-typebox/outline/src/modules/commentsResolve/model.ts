import { t, type UnwrapSchema } from 'elysia'
import { CommentSchema, PolicySchema } from '../../components/schemas'

export const CommentsResolveModel = {
  commentsResolveBody: t.Object({
    id: t.String({ format: 'uuid', description: 'Unique identifier for the comment.' }),
  }),
  commentsResolveResponse200: t.Object({
    data: t.Optional(CommentSchema),
    policies: t.Optional(t.Array(PolicySchema)),
  }),
  commentsResolveResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type CommentsResolveModel = {
  [k in keyof typeof CommentsResolveModel]: UnwrapSchema<(typeof CommentsResolveModel)[k]>
}
