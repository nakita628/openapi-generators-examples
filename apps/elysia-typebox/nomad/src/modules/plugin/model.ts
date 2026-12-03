import { t, type UnwrapSchema } from 'elysia'
import { CSIPluginSchema } from '../../components/schemas'

export const PluginModel = {
  GetPluginCSIParams: t.Object({ pluginID: t.String() }),
  GetPluginCSIQuery: t.Object({
    region: t.Optional(t.String()),
    namespace: t.Optional(t.String()),
    wait: t.Optional(t.String()),
    stale: t.Optional(t.String()),
    prefix: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    next_token: t.Optional(t.String()),
  }),
  GetPluginCSIHeaders: t.Object({
    index: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'x-nomad-token': t.Optional(t.String()),
  }),
  GetPluginCSIResponse200: t.Array(CSIPluginSchema),
} as const

export type PluginModel = { [k in keyof typeof PluginModel]: UnwrapSchema<(typeof PluginModel)[k]> }
