import { t, type UnwrapSchema } from 'elysia'
import { NextPageSchema, ReactionCompactSchema } from '../../components/schemas'

export const ReactionsModel = {
  getReactionsOnObjectQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    offset: t.Optional(t.String()),
    target: t.String(),
    emoji_base: t.String(),
  }),
  getReactionsOnObjectResponse200: t.Object({
    data: t.Optional(t.Array(ReactionCompactSchema)),
    next_page: t.Optional(NextPageSchema),
  }),
} as const

export type ReactionsModel = {
  [k in keyof typeof ReactionsModel]: UnwrapSchema<(typeof ReactionsModel)[k]>
}
