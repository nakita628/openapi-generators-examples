import { t, type UnwrapSchema } from 'elysia'

export const MeModel = {
  userSettingsUpsertParams: t.Object({ category: t.String() }),
  userSettingsDeleteParams: t.Object({ category: t.String() }),
} as const

export type MeModel = { [k in keyof typeof MeModel]: UnwrapSchema<(typeof MeModel)[k]> }
