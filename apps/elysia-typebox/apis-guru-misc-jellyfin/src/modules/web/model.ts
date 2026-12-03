import { t, type UnwrapSchema } from 'elysia'
import { ConfigurationPageInfoSchema } from '../../components/schemas'

export const WebModel = {
  GetDashboardConfigurationPageQuery: t.Object({
    name: t.Optional(t.Union([t.String({ description: 'The name of the page.' }), t.Null()])),
  }),
  GetConfigurationPagesQuery: t.Object({
    enableInMainMenu: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Boolean({ description: 'Whether to enable in the main menu.' }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    pageType: t.Optional(
      t.UnionEnum(['PluginConfiguration', 'None'], {
        description: 'Enum ConfigurationPageType.',
        default: undefined,
      }),
    ),
  }),
  GetConfigurationPagesResponse200: t.Array(ConfigurationPageInfoSchema),
} as const

export type WebModel = { [k in keyof typeof WebModel]: UnwrapSchema<(typeof WebModel)[k]> }
