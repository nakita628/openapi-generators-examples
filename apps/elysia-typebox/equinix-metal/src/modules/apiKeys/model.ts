import { t, type UnwrapSchema } from 'elysia'

export const ApiKeysModel = {
  deleteAPIKeyParams: t.Object({ id: t.String({ format: 'uuid' }) }),
} as const

export type ApiKeysModel = {
  [k in keyof typeof ApiKeysModel]: UnwrapSchema<(typeof ApiKeysModel)[k]>
}
