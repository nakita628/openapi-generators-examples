import { t, type UnwrapSchema } from 'elysia'
import { AuthSchema } from '../../components/schemas'

export const AuthInfoModel = {
  authInfoResponse200: t.Object({ data: t.Optional(AuthSchema) }),
  authInfoResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type AuthInfoModel = {
  [k in keyof typeof AuthInfoModel]: UnwrapSchema<(typeof AuthInfoModel)[k]>
}
