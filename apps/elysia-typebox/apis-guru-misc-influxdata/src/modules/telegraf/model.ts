import { t, type UnwrapSchema } from 'elysia'

export const TelegrafModel = {
  GetTelegrafPluginsQuery: t.Object({ type: t.Optional(t.String()) }),
  GetTelegrafPluginsHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
} as const

export type TelegrafModel = {
  [k in keyof typeof TelegrafModel]: UnwrapSchema<(typeof TelegrafModel)[k]>
}
