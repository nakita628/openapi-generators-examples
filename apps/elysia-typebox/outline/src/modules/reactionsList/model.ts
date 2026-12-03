import { t, type UnwrapSchema } from 'elysia'
import { PaginationSchema, PolicySchema, ReactionSchema } from '../../components/schemas'

export const ReactionsListModel = {
  reactionsListBody: t.Intersect([
    PaginationSchema,
    t.Object({
      commentId: t.String({
        format: 'uuid',
        description: 'Identifier for the comment to list reactions for.',
      }),
    }),
  ]),
  reactionsListResponse200: t.Object({
    data: t.Optional(t.Array(ReactionSchema)),
    pagination: t.Optional(PaginationSchema),
    policies: t.Optional(t.Array(PolicySchema)),
  }),
  reactionsListResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type ReactionsListModel = {
  [k in keyof typeof ReactionsListModel]: UnwrapSchema<(typeof ReactionsListModel)[k]>
}
