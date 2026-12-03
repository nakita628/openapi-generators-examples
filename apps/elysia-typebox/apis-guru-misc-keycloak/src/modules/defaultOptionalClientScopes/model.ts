import { t, type UnwrapSchema } from 'elysia'
import { ClientScopeRepresentationSchema } from '../../components/schemas'

export const DefaultOptionalClientScopesModel = {
  getByRealmDefaultOptionalClientScopesParams: t.Object({ realm: t.String() }),
  getByRealmDefaultOptionalClientScopesResponse2XX: t.Array(ClientScopeRepresentationSchema),
  putByRealmDefaultOptionalClientScopesByClientScopeIdParams: t.Object({
    realm: t.String(),
    clientScopeId: t.String(),
  }),
  deleteByRealmDefaultOptionalClientScopesByClientScopeIdParams: t.Object({
    realm: t.String(),
    clientScopeId: t.String(),
  }),
} as const

export type DefaultOptionalClientScopesModel = {
  [k in keyof typeof DefaultOptionalClientScopesModel]: UnwrapSchema<
    (typeof DefaultOptionalClientScopesModel)[k]
  >
}
