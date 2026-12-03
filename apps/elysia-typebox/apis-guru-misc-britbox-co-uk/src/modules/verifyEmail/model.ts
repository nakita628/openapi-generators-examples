import { t, type UnwrapSchema } from 'elysia'

export const VerifyEmailModel = {
  verifyEmailQuery: t.Object({
    ff: t.Optional(
      t.Array(
        t.UnionEnum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'], { default: undefined }),
      ),
    ),
    lang: t.Optional(t.String()),
  }),
} as const

export type VerifyEmailModel = {
  [k in keyof typeof VerifyEmailModel]: UnwrapSchema<(typeof VerifyEmailModel)[k]>
}
