import { t, type UnwrapSchema } from 'elysia'
import { AccessTokenSchema } from '../../components/schemas'

export const RegisterModel = {
  registerQuery: t.Object({
    ff: t.Optional(
      t.Array(
        t.UnionEnum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'], { default: undefined }),
      ),
    ),
    lang: t.Optional(t.String()),
  }),
  registerResponse200: t.Array(AccessTokenSchema),
} as const

export type RegisterModel = {
  [k in keyof typeof RegisterModel]: UnwrapSchema<(typeof RegisterModel)[k]>
}
