import { t, type UnwrapSchema } from 'elysia'

export const ConfigModel = {
  GetConfigHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
} as const

export type ConfigModel = { [k in keyof typeof ConfigModel]: UnwrapSchema<(typeof ConfigModel)[k]> }
