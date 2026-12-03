import { t, type UnwrapSchema } from 'elysia'

export const PluginsModel = {
  getPluginsResponse200: t.Unknown(),
  getPluginsByIdParams: t.Object({ id: t.String() }),
  getPluginsByIdResponse200: t.Unknown(),
} as const

export type PluginsModel = {
  [k in keyof typeof PluginsModel]: UnwrapSchema<(typeof PluginsModel)[k]>
}
