import { t, type UnwrapSchema } from 'elysia'
import { SecureSendLinkSchema } from '../../components/schemas'

export const SecuresendModel = {
  secureSendListQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
  }),
  secureSendListResponse200: t.Array(SecureSendLinkSchema),
  secureSendRevokeQuery: t.Object({ id: t.Integer({ minimum: 1, maximum: 2147483647 }) }),
} as const

export type SecuresendModel = {
  [k in keyof typeof SecuresendModel]: UnwrapSchema<(typeof SecuresendModel)[k]>
}
