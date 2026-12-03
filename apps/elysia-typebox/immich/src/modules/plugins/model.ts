import { t, type UnwrapSchema } from 'elysia'
import {
  PluginMethodResponseDtoSchema,
  PluginResponseDtoSchema,
  PluginTemplateResponseDtoSchema,
} from '../../components/schemas'

export const PluginsModel = {
  searchPluginsQuery: t.Object({
    description: t.Optional(t.String()),
    enabled: t.Optional(t.Boolean()),
    id: t.Optional(
      t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      }),
    ),
    name: t.Optional(t.String()),
    title: t.Optional(t.String()),
    version: t.Optional(t.String()),
  }),
  searchPluginsResponse200: t.Array(PluginResponseDtoSchema),
  searchPluginMethodsQuery: t.Object({
    description: t.Optional(t.String()),
    enabled: t.Optional(t.Boolean()),
    id: t.Optional(
      t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      }),
    ),
    name: t.Optional(t.String()),
    pluginName: t.Optional(t.String()),
    pluginVersion: t.Optional(t.String()),
    title: t.Optional(t.String()),
    trigger: t.Optional(
      t.UnionEnum(['AssetCreate', 'AssetMetadataExtraction', 'AssetOcrExtraction', 'AssetTagged'], {
        description: 'Plugin trigger type',
        default: undefined,
      }),
    ),
    type: t.Optional(t.Literal('AssetV1', { description: 'Workflow type' })),
  }),
  searchPluginMethodsResponse200: t.Array(PluginMethodResponseDtoSchema),
  searchPluginTemplatesResponse200: t.Array(PluginTemplateResponseDtoSchema),
  getPluginParams: t.Object({
    id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
  }),
} as const

export type PluginsModel = {
  [k in keyof typeof PluginsModel]: UnwrapSchema<(typeof PluginsModel)[k]>
}
