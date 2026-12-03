import { t, type UnwrapSchema } from 'elysia'

export const PublickeyModel = {
  getPublicKeyQuery: t.Object({ purpose: t.Optional(t.String()), format: t.Optional(t.String()) }),
} as const

export type PublickeyModel = {
  [k in keyof typeof PublickeyModel]: UnwrapSchema<(typeof PublickeyModel)[k]>
}
