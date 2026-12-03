import { t, type UnwrapSchema } from 'elysia'
import { CSIPluginListStubSchema } from '../../components/schemas'

export const PluginsModel = {
  GetPluginsQuery: t.Object({
    region: t.Optional(t.String()),
    namespace: t.Optional(t.String()),
    wait: t.Optional(t.String()),
    stale: t.Optional(t.String()),
    prefix: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    next_token: t.Optional(t.String()),
  }),
  GetPluginsHeaders: t.Object({
    index: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'x-nomad-token': t.Optional(t.String()),
  }),
  GetPluginsResponse200: t.Array(CSIPluginListStubSchema),
} as const

export type PluginsModel = {
  [k in keyof typeof PluginsModel]: UnwrapSchema<(typeof PluginsModel)[k]>
}
