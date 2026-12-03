import { t, type UnwrapSchema } from 'elysia'
import { CommentSchema, PolicySchema } from '../../components/schemas'

export const CommentsInfoModel = {
  commentsInfoBody: t.Object({
    id: t.String({ format: 'uuid' }),
    includeAnchorText: t.Optional(
      t.Boolean({
        description:
          'Include the document text that the comment is anchored to, if any, in the response.',
      }),
    ),
  }),
  commentsInfoResponse200: t.Object({
    data: t.Optional(CommentSchema),
    policies: t.Optional(t.Array(PolicySchema)),
  }),
  commentsInfoResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type CommentsInfoModel = {
  [k in keyof typeof CommentsInfoModel]: UnwrapSchema<(typeof CommentsInfoModel)[k]>
}
