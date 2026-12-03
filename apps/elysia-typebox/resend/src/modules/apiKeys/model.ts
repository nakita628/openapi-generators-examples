import { t, type UnwrapSchema } from 'elysia'

export const ApiKeysModel = {
  apiKeysListQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    after: t.Optional(t.String()),
    before: t.Optional(t.String()),
  }),
  apiKeysRemoveParams: t.Object({ api_key_id: t.String() }),
  apiKeysUpdateParams: t.Object({ api_key_id: t.String() }),
} as const

export type ApiKeysModel = {
  [k in keyof typeof ApiKeysModel]: UnwrapSchema<(typeof ApiKeysModel)[k]>
}
