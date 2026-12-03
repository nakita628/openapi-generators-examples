import { t, type UnwrapSchema } from 'elysia'
import { CommentSchema } from '../../components/schemas'

export const CommentsCreateModel = {
  commentsCreateBody: t.Object({
    id: t.Optional(t.String({ format: 'uuid' })),
    documentId: t.String({ format: 'uuid' }),
    parentCommentId: t.Optional(t.String({ format: 'uuid' })),
    data: t.Optional(t.Object({}, { description: 'The body of the comment.' })),
    text: t.Optional(
      t.String({
        maxLength: 10000,
        example: 'Sounds great',
        description: 'The body of the comment in markdown.',
      }),
    ),
    anchorText: t.Optional(
      t.String({
        description:
          "Plain text substring to anchor the comment to as an inline comment. The first occurrence in the document's plain text is used unless disambiguated by `anchorPrefix` and/or `anchorSuffix`.",
      }),
    ),
    anchorPrefix: t.Optional(
      t.String({
        description:
          'Text immediately preceding `anchorText`, used to disambiguate between multiple occurrences. Requires `anchorText`.',
      }),
    ),
    anchorSuffix: t.Optional(
      t.String({
        description:
          'Text immediately following `anchorText`, used to disambiguate between multiple occurrences. Requires `anchorText`.',
      }),
    ),
  }),
  commentsCreateResponse200: t.Object({ data: t.Optional(CommentSchema) }),
  commentsCreateResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type CommentsCreateModel = {
  [k in keyof typeof CommentsCreateModel]: UnwrapSchema<(typeof CommentsCreateModel)[k]>
}
