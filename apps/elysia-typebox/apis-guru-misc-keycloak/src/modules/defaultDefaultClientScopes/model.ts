import { t, type UnwrapSchema } from 'elysia'
import { ClientScopeRepresentationSchema } from '../../components/schemas'

export const DefaultDefaultClientScopesModel = {
  getByRealmDefaultDefaultClientScopesParams: t.Object({ realm: t.String() }),
  getByRealmDefaultDefaultClientScopesResponse2XX: t.Array(ClientScopeRepresentationSchema),
  putByRealmDefaultDefaultClientScopesByClientScopeIdParams: t.Object({
    realm: t.String(),
    clientScopeId: t.String(),
  }),
  deleteByRealmDefaultDefaultClientScopesByClientScopeIdParams: t.Object({
    realm: t.String(),
    clientScopeId: t.String(),
  }),
} as const

export type DefaultDefaultClientScopesModel = {
  [k in keyof typeof DefaultDefaultClientScopesModel]: UnwrapSchema<
    (typeof DefaultDefaultClientScopesModel)[k]
  >
}
