import { t, type UnwrapSchema } from 'elysia'
import { CommentSchema, PolicySchema } from '../../components/schemas'

export const CommentsUpdateModel = {
  commentsUpdateBody: t.Object({
    id: t.String({ format: 'uuid' }),
    data: t.Optional(t.Object({}, { description: 'The body of the comment.' })),
    text: t.Optional(
      t.String({
        maxLength: 10000,
        example: 'Sounds great',
        description: 'The body of the comment in markdown.',
      }),
    ),
  }),
  commentsUpdateResponse200: t.Object({
    data: t.Optional(CommentSchema),
    policies: t.Optional(t.Array(PolicySchema)),
  }),
  commentsUpdateResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type CommentsUpdateModel = {
  [k in keyof typeof CommentsUpdateModel]: UnwrapSchema<(typeof CommentsUpdateModel)[k]>
}
