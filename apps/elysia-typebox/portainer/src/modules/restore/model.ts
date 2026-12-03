import { t, type UnwrapSchema } from 'elysia'

export const RestoreModel = {
  RestoreHeaders: t.Object({ 'x-setup-token': t.Optional(t.String()) }),
} as const

export type RestoreModel = {
  [k in keyof typeof RestoreModel]: UnwrapSchema<(typeof RestoreModel)[k]>
}
