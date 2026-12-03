import { t, type UnwrapSchema } from 'elysia'

export const MeModel = {
  getAuthenticatedUserQuery: t.Object({ onlyId: t.Optional(t.Boolean({ default: false })) }),
} as const

export type MeModel = { [k in keyof typeof MeModel]: UnwrapSchema<(typeof MeModel)[k]> }
