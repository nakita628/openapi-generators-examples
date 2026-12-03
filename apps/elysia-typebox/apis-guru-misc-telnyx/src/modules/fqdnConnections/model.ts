import { t, type UnwrapSchema } from 'elysia'
import { FqdnConnectionSchema, PaginationMetaSchema } from '../../components/schemas'

export const FqdnConnectionsModel = {
  listFqdnConnectionsQuery: t.Object({
    'page[number]': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    'page[size]': t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 20 })),
    'filter[connection_name][contains]': t.Optional(t.String({ default: null })),
    sort: t.Optional(
      t.UnionEnum(['created_at', 'connection_name', 'active'], {
        example: 'connection_name',
        default: 'created_at',
      }),
    ),
  }),
  listFqdnConnectionsResponse200: t.Object(
    { data: t.Optional(t.Array(FqdnConnectionSchema)), meta: t.Optional(PaginationMetaSchema) },
    { title: 'List FQDN Connections Response' },
  ),
  createFqdnConnectionResponse201: t.Object(
    { data: t.Optional(FqdnConnectionSchema) },
    { title: 'FQDN Connection Response' },
  ),
  retrieveFqdnConnectionParams: t.Object({ id: t.String() }),
  retrieveFqdnConnectionResponse200: t.Object(
    { data: t.Optional(FqdnConnectionSchema) },
    { title: 'FQDN Connection Response' },
  ),
  deleteFqdnConnectionParams: t.Object({ id: t.String() }),
  deleteFqdnConnectionResponse200: t.Object(
    { data: t.Optional(FqdnConnectionSchema) },
    { title: 'FQDN Connection Response' },
  ),
  updateFqdnConnectionParams: t.Object({ id: t.String() }),
  updateFqdnConnectionResponse200: t.Object(
    { data: t.Optional(FqdnConnectionSchema) },
    { title: 'FQDN Connection Response' },
  ),
} as const

export type FqdnConnectionsModel = {
  [k in keyof typeof FqdnConnectionsModel]: UnwrapSchema<(typeof FqdnConnectionsModel)[k]>
}
