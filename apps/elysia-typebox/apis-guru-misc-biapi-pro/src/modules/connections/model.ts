import { t, type UnwrapSchema } from 'elysia'
import {
  ConnectionSchema,
  ConnectionLogSchema,
  ConnectionSourceSchema,
} from '../../components/schemas'

export const ConnectionsModel = {
  getConnectionsQuery: t.Object({ expand: t.Optional(t.String()) }),
  getConnectionsResponse200: t.Object({
    connections: t.Array(ConnectionSchema),
    total: t.Optional(t.Number({ description: 'total number of results' })),
  }),
  getConnectionsById_connectionLogsParams: t.Object({
    id_connection: t.Integer({ maximum: 9007199254740991 }),
  }),
  getConnectionsById_connectionLogsQuery: t.Object({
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
  getConnectionsById_connectionLogsResponse200: t.Object({
    connectionlogs: t.Array(ConnectionLogSchema),
    total: t.Optional(t.Number({ description: 'total number of results' })),
  }),
  getConnectionsById_connectionSourcesParams: t.Object({
    id_connection: t.Integer({ maximum: 9007199254740991 }),
  }),
  getConnectionsById_connectionSourcesQuery: t.Object({ expand: t.Optional(t.String()) }),
  getConnectionsById_connectionSourcesResponse200: t.Object({
    sources: t.Array(ConnectionSourceSchema),
    total: t.Optional(t.Number({ description: 'total number of results' })),
  }),
  putConnectionsById_connectionSourcesById_sourceParams: t.Object({
    id_connection: t.Integer({ maximum: 9007199254740991 }),
    id_source: t.Integer({ maximum: 9007199254740991 }),
  }),
  putConnectionsById_connectionSourcesById_sourceQuery: t.Object({
    background: t.Optional(t.Boolean()),
    expand: t.Optional(t.String()),
  }),
  putConnectionsById_connectionSourcesById_sourceBody: t.Form({
    disabled: t.Optional(t.BooleanString({ description: 'to enable or disable connector source' })),
    force: t.Optional(
      t.BooleanString({
        description: "whether to force the synchronization on the source if it's in error",
      }),
    ),
    synchronize: t.Optional(
      t.BooleanString({
        description: "whether to force a synchronization on the source if it's not disabled",
      }),
    ),
  }),
  postConnectionsById_connectionSourcesById_sourceParams: t.Object({
    id_connection: t.Integer({ maximum: 9007199254740991 }),
    id_source: t.Integer({ maximum: 9007199254740991 }),
  }),
  postConnectionsById_connectionSourcesById_sourceQuery: t.Object({
    background: t.Optional(t.Boolean()),
    expand: t.Optional(t.String()),
  }),
  postConnectionsById_connectionSourcesById_sourceBody: t.Form({
    disabled: t.Optional(t.BooleanString({ description: 'to enable or disable connector source' })),
    synchronize: t.Optional(
      t.BooleanString({
        description: "whether to force a synchronization on the source if it's not disabled",
      }),
    ),
  }),
  deleteConnectionsById_connectionSourcesById_sourceParams: t.Object({
    id_connection: t.Integer({ maximum: 9007199254740991 }),
    id_source: t.Integer({ maximum: 9007199254740991 }),
  }),
  deleteConnectionsById_connectionSourcesById_sourceQuery: t.Object({
    expand: t.Optional(t.String()),
  }),
} as const

export type ConnectionsModel = {
  [k in keyof typeof ConnectionsModel]: UnwrapSchema<(typeof ConnectionsModel)[k]>
}
