import { t, type UnwrapSchema } from 'elysia'
import { ConnectionLogSchema } from '../../components/schemas'

export const LogsModel = {
  getLogsQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    min_date: t.Optional(t.Date()),
    max_date: t.Optional(t.Date()),
    period: t.Optional(t.String()),
    id_user: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    id_connection: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    id_connector: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    connector_uuid: t.Optional(t.String()),
    error: t.Optional(t.String()),
    id_source: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    id_max: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    expand: t.Optional(t.String()),
  }),
  getLogsResponse200: t.Object({
    connectionlogs: t.Array(ConnectionLogSchema),
    total: t.Optional(t.Number({ description: 'total number of results' })),
  }),
} as const

export type LogsModel = { [k in keyof typeof LogsModel]: UnwrapSchema<(typeof LogsModel)[k]> }
