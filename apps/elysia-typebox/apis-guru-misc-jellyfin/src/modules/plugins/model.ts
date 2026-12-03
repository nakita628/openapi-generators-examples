import { t, type UnwrapSchema } from 'elysia'
import { PluginInfoSchema, VersionSchema } from '../../components/schemas'

export const PluginsModel = {
  GetPluginsResponse200: t.Array(PluginInfoSchema),
  UninstallPluginParams: t.Object({
    pluginId: t.String({ format: 'uuid', description: 'Plugin id.' }),
  }),
  GetPluginConfigurationParams: t.Object({
    pluginId: t.String({ format: 'uuid', description: 'Plugin id.' }),
  }),
  UpdatePluginConfigurationParams: t.Object({
    pluginId: t.String({ format: 'uuid', description: 'Plugin id.' }),
  }),
  GetPluginManifestParams: t.Object({
    pluginId: t.String({ format: 'uuid', description: 'Plugin id.' }),
  }),
  UninstallPluginByVersionParams: t.Object({
    pluginId: t.String({ format: 'uuid', description: 'Plugin id.' }),
    version: VersionSchema,
  }),
  DisablePluginParams: t.Object({
    pluginId: t.String({ format: 'uuid', description: 'Plugin id.' }),
    version: VersionSchema,
  }),
  EnablePluginParams: t.Object({
    pluginId: t.String({ format: 'uuid', description: 'Plugin id.' }),
    version: VersionSchema,
  }),
  GetPluginImageParams: t.Object({
    pluginId: t.String({ format: 'uuid', description: 'Plugin id.' }),
    version: VersionSchema,
  }),
} as const

export type PluginsModel = {
  [k in keyof typeof PluginsModel]: UnwrapSchema<(typeof PluginsModel)[k]>
}
