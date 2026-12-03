import { t, type UnwrapSchema } from 'elysia'
import { WebauthnCredentialSchema } from '../../components/schemas'

export const WebauthnModel = {
  webauthnListQuery: t.Object({
    rp_id: t.Optional(t.String()),
    item_id: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
  }),
  webauthnListResponse200: t.Array(WebauthnCredentialSchema),
  webauthnDeleteQuery: t.Object({ id: t.Integer({ minimum: 1, maximum: 9007199254740991 }) }),
  webauthnDeleteResponse200: t.Object({
    error: t.Optional(t.Boolean()),
    id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    item_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
} as const

export type WebauthnModel = {
  [k in keyof typeof WebauthnModel]: UnwrapSchema<(typeof WebauthnModel)[k]>
}
