import { t, type UnwrapSchema } from 'elysia'
import { CredentialConnectionSchema, PaginationMetaSchema } from '../../components/schemas'

export const CredentialConnectionsModel = {
  listCredentialConnectionsQuery: t.Object({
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
  listCredentialConnectionsResponse200: t.Object(
    {
      data: t.Optional(t.Array(CredentialConnectionSchema)),
      meta: t.Optional(PaginationMetaSchema),
    },
    { title: 'List Credential Connections Response' },
  ),
  createCredentialConnectionResponse201: t.Object(
    { data: t.Optional(CredentialConnectionSchema) },
    { title: 'Credential Connection Response' },
  ),
  retrieveCredentialConnectionParams: t.Object({ id: t.String() }),
  retrieveCredentialConnectionResponse200: t.Object(
    { data: t.Optional(CredentialConnectionSchema) },
    { title: 'Credential Connection Response' },
  ),
  deleteCredentialConnectionParams: t.Object({ id: t.String() }),
  deleteCredentialConnectionResponse200: t.Object(
    { data: t.Optional(CredentialConnectionSchema) },
    { title: 'Credential Connection Response' },
  ),
  updateCredentialConnectionParams: t.Object({ id: t.String() }),
  updateCredentialConnectionResponse200: t.Object(
    { data: t.Optional(CredentialConnectionSchema) },
    { title: 'Credential Connection Response' },
  ),
} as const

export type CredentialConnectionsModel = {
  [k in keyof typeof CredentialConnectionsModel]: UnwrapSchema<
    (typeof CredentialConnectionsModel)[k]
  >
}
