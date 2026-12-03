import { t, type UnwrapSchema } from 'elysia'
import { ConfigLogSchema } from '../../components/schemas'

export const ConfigModel = {
  getConfigQuery: t.Object({ search: t.Optional(t.String()) }),
  getConfigLogsQuery: t.Object({
    search: t.Optional(t.String()),
    type: t.Optional(t.String()),
    min_date: t.Optional(t.Date()),
    max_date: t.Optional(t.Date()),
    expand: t.Optional(t.String()),
  }),
  getConfigLogsResponse200: t.Object({
    configlogs: t.Array(ConfigLogSchema),
    total: t.Optional(t.Number({ description: 'total number of results' })),
  }),
} as const

export type ConfigModel = { [k in keyof typeof ConfigModel]: UnwrapSchema<(typeof ConfigModel)[k]> }
