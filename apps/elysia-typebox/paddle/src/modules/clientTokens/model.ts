import { t, type UnwrapSchema } from 'elysia'
import { ClientTokenSchema, MetaSchema, PaginatedMetaSchema } from '../../components/schemas'

export const ClientTokensModel = {
  listClientTokensQuery: t.Object({
    after: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ maximum: 200, default: 50 })),
    order_by: t.Optional(t.String({ default: 'id[DESC]' })),
    status: t.Optional(
      t.Array(t.UnionEnum(['active', 'revoked'], { default: undefined }), { default: ['active'] }),
    ),
  }),
  listClientTokensHeaders: t.Object({ 'skip-count': t.Optional(t.String()) }),
  listClientTokensResponse200: t.Object({
    data: t.Array(ClientTokenSchema),
    meta: PaginatedMetaSchema,
  }),
  createClientTokenResponse201: t.Object({ data: ClientTokenSchema, meta: MetaSchema }),
  getClientTokenParams: t.Object({ client_token_id: t.String() }),
  getClientTokenResponse200: t.Object({ data: ClientTokenSchema, meta: MetaSchema }),
  updateClientTokenParams: t.Object({ client_token_id: t.String() }),
  updateClientTokenResponse200: t.Object({ data: ClientTokenSchema, meta: MetaSchema }),
} as const

export type ClientTokensModel = {
  [k in keyof typeof ClientTokensModel]: UnwrapSchema<(typeof ClientTokensModel)[k]>
}
