import { t, type UnwrapSchema } from 'elysia'
import { ConfigurationPageInfoSchema } from '../../components/schemas'

export const WebModel = {
  GetDashboardConfigurationPageQuery: t.Object({ name: t.Optional(t.String()) }),
  GetConfigurationPagesQuery: t.Object({ enableInMainMenu: t.Optional(t.Boolean()) }),
  GetConfigurationPagesResponse200: t.Array(ConfigurationPageInfoSchema),
} as const

export type WebModel = { [k in keyof typeof WebModel]: UnwrapSchema<(typeof WebModel)[k]> }
