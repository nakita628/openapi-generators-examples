import { t, type UnwrapSchema } from 'elysia'
import { ConnectionModelGetSchema } from '../../components/schemas'

export const ConnectionsModel = {
  get_connections_resourceHeaders: t.Object({ 'x-fields': t.Optional(t.String()) }),
  get_connections_resourceResponse200: t.Array(ConnectionModelGetSchema),
  post_connections_resourceHeaders: t.Object({ 'x-fields': t.Optional(t.String()) }),
  get_connection_resourceParams: t.Object({ connection_id: t.String() }),
  get_connection_resourceHeaders: t.Object({ 'x-fields': t.Optional(t.String()) }),
  delete_connection_resourceParams: t.Object({ connection_id: t.String() }),
  patch_connection_resourceParams: t.Object({ connection_id: t.String() }),
  patch_connection_resourceHeaders: t.Object({ 'x-fields': t.Optional(t.String()) }),
} as const

export type ConnectionsModel = {
  [k in keyof typeof ConnectionsModel]: UnwrapSchema<(typeof ConnectionsModel)[k]>
}
