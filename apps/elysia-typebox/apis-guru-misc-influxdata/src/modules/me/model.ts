import { t, type UnwrapSchema } from 'elysia'

export const MeModel = {
  GetMeHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PutMePasswordHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
} as const

export type MeModel = { [k in keyof typeof MeModel]: UnwrapSchema<(typeof MeModel)[k]> }
