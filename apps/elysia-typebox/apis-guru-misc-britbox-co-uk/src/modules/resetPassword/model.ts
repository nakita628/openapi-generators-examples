import { t, type UnwrapSchema } from 'elysia'

export const ResetPasswordModel = {
  resetPasswordQuery: t.Object({
    ff: t.Optional(
      t.Array(
        t.UnionEnum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'], { default: undefined }),
      ),
    ),
    lang: t.Optional(t.String()),
  }),
} as const

export type ResetPasswordModel = {
  [k in keyof typeof ResetPasswordModel]: UnwrapSchema<(typeof ResetPasswordModel)[k]>
}
