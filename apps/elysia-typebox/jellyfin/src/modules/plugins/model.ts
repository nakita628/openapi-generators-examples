import { t, type UnwrapSchema } from 'elysia'
import { PluginInfoSchema } from '../../components/schemas'

export const PluginsModel = {
  GetPluginsResponse200: t.Array(PluginInfoSchema),
  UninstallPluginParams: t.Object({ pluginId: t.String({ format: 'uuid' }) }),
  UninstallPluginByVersionParams: t.Object({
    pluginId: t.String({ format: 'uuid' }),
    version: t.String(),
  }),
  DisablePluginParams: t.Object({ pluginId: t.String({ format: 'uuid' }), version: t.String() }),
  EnablePluginParams: t.Object({ pluginId: t.String({ format: 'uuid' }), version: t.String() }),
  GetPluginImageParams: t.Object({ pluginId: t.String({ format: 'uuid' }), version: t.String() }),
  GetPluginConfigurationParams: t.Object({ pluginId: t.String({ format: 'uuid' }) }),
  UpdatePluginConfigurationParams: t.Object({ pluginId: t.String({ format: 'uuid' }) }),
  GetPluginManifestParams: t.Object({ pluginId: t.String({ format: 'uuid' }) }),
} as const

export type PluginsModel = {
  [k in keyof typeof PluginsModel]: UnwrapSchema<(typeof PluginsModel)[k]>
}
