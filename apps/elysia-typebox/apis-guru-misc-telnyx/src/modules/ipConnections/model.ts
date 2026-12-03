import { t, type UnwrapSchema } from 'elysia'
import { IpConnectionSchema, PaginationMetaSchema } from '../../components/schemas'

export const IpConnectionsModel = {
  listIpConnectionsQuery: t.Object({
    'page[number]': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    'page[size]': t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 20 })),
    'filter[connection_name][contains]': t.Optional(t.String({ default: null })),
    'filter[outbound.outbound_voice_profile_id]': t.Optional(
      t.String({ example: '1293384261075731499' }),
    ),
    sort: t.Optional(
      t.UnionEnum(['created_at', 'connection_name', 'active'], {
        example: 'connection_name',
        default: 'created_at',
      }),
    ),
  }),
  listIpConnectionsResponse200: t.Object(
    { data: t.Optional(t.Array(IpConnectionSchema)), meta: t.Optional(PaginationMetaSchema) },
    { title: 'List Ip Connections Response' },
  ),
  createIpConnectionResponse201: t.Object(
    { data: t.Optional(IpConnectionSchema) },
    { title: 'Ip Connection Response' },
  ),
  retrieveIpConnectionParams: t.Object({ id: t.String() }),
  retrieveIpConnectionResponse200: t.Object(
    { data: t.Optional(IpConnectionSchema) },
    { title: 'Ip Connection Response' },
  ),
  deleteIpConnectionParams: t.Object({ id: t.String() }),
  deleteIpConnectionResponse200: t.Object(
    { data: t.Optional(IpConnectionSchema) },
    { title: 'Ip Connection Response' },
  ),
  updateIpConnectionParams: t.Object({ id: t.String() }),
  updateIpConnectionResponse200: t.Object(
    { data: t.Optional(IpConnectionSchema) },
    { title: 'Ip Connection Response' },
  ),
} as const

export type IpConnectionsModel = {
  [k in keyof typeof IpConnectionsModel]: UnwrapSchema<(typeof IpConnectionsModel)[k]>
}
