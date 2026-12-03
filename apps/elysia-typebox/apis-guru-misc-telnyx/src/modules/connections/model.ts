import { t, type UnwrapSchema } from 'elysia'
import { ConnectionSchema, PaginationMetaSchema } from '../../components/schemas'

export const ConnectionsModel = {
  listConnectionsQuery: t.Object({
    'page[number]': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    'page[size]': t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 20 })),
    'filter[connection_name][contains]': t.Optional(t.String({ default: null })),
    'filter[outbound_voice_profile_id]': t.Optional(t.String({ example: '1293384261075731499' })),
    sort: t.Optional(
      t.UnionEnum(['created_at', 'connection_name', 'active'], {
        example: 'connection_name',
        default: 'created_at',
      }),
    ),
  }),
  listConnectionsResponse200: t.Object(
    { data: t.Optional(t.Array(ConnectionSchema)), meta: t.Optional(PaginationMetaSchema) },
    { title: 'List Connections Response' },
  ),
  retrieveConnectionParams: t.Object({ id: t.String() }),
  retrieveConnectionResponse200: t.Object(
    { data: t.Optional(ConnectionSchema) },
    { title: 'Connection Response' },
  ),
} as const

export type ConnectionsModel = {
  [k in keyof typeof ConnectionsModel]: UnwrapSchema<(typeof ConnectionsModel)[k]>
}
