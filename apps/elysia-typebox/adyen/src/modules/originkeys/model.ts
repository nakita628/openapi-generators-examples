import { t, type UnwrapSchema } from 'elysia'

export const OriginkeysModel = {
  postOriginKeysHeaders: t.Object({ 'idempotency-key': t.Optional(t.String()) }),
} as const

export type OriginkeysModel = {
  [k in keyof typeof OriginkeysModel]: UnwrapSchema<(typeof OriginkeysModel)[k]>
}
