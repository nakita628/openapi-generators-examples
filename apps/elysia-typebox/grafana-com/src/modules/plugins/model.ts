import { t, type UnwrapSchema } from 'elysia'

export const PluginsModel = {
  getPluginParams: t.Object({ slug: t.String() }),
  getPluginQuery: t.Object({ version: t.Optional(t.String()) }),
} as const

export type PluginsModel = {
  [k in keyof typeof PluginsModel]: UnwrapSchema<(typeof PluginsModel)[k]>
}
