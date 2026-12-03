import { t, type UnwrapSchema } from 'elysia'

export const RequestPasswordResetModel = {
  forgotPasswordQuery: t.Object({
    ff: t.Optional(
      t.Array(
        t.UnionEnum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'], { default: undefined }),
      ),
    ),
    lang: t.Optional(t.String()),
  }),
} as const

export type RequestPasswordResetModel = {
  [k in keyof typeof RequestPasswordResetModel]: UnwrapSchema<(typeof RequestPasswordResetModel)[k]>
}
