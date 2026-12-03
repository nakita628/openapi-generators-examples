import { t, type UnwrapSchema } from 'elysia'

export const ConfigModel = {
  config_config_getHeaders: t.Object({
    authorization: t.Optional(t.String({ title: 'Authorization' })),
  }),
} as const

export type ConfigModel = { [k in keyof typeof ConfigModel]: UnwrapSchema<(typeof ConfigModel)[k]> }
