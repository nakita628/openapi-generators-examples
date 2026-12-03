import { t, type UnwrapSchema } from 'elysia'

export const CommentsModel = {
  plusCommentsGetParams: t.Object({ commentId: t.String() }),
  plusCommentsGetQuery: t.Object({
    alt: t.Optional(t.Literal('json')),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean()),
    quotaUser: t.Optional(t.String()),
    userIp: t.Optional(t.String()),
  }),
} as const

export type CommentsModel = {
  [k in keyof typeof CommentsModel]: UnwrapSchema<(typeof CommentsModel)[k]>
}
