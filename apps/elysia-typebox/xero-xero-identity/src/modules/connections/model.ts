import { t, type UnwrapSchema } from 'elysia'
import { ConnectionSchema } from '../../components/schemas'

export const ConnectionsModel = {
  getConnectionsQuery: t.Object({ authEventId: t.Optional(t.String({ format: 'uuid' })) }),
  getConnectionsResponse200: t.Array(ConnectionSchema),
  deleteConnectionParams: t.Object({ id: t.String({ format: 'uuid' }) }),
} as const

export type ConnectionsModel = {
  [k in keyof typeof ConnectionsModel]: UnwrapSchema<(typeof ConnectionsModel)[k]>
}
