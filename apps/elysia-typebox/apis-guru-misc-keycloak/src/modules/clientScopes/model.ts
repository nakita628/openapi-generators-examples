import { t, type UnwrapSchema } from 'elysia'
import {
  ClientScopeRepresentationSchema,
  ProtocolMapperRepresentationSchema,
  RoleRepresentationSchema,
} from '../../components/schemas'

export const ClientScopesModel = {
  getByRealmClientScopesParams: t.Object({ realm: t.String() }),
  getByRealmClientScopesResponse2XX: t.Array(ClientScopeRepresentationSchema),
  postByRealmClientScopesParams: t.Object({ realm: t.String() }),
  getByRealmClientScopesById1ProtocolMappersModelsById2Params: t.Object({
    realm: t.String(),
    id1: t.String(),
    id2: t.String(),
  }),
  putByRealmClientScopesById1ProtocolMappersModelsById2Params: t.Object({
    realm: t.String(),
    id1: t.String(),
    id2: t.String(),
  }),
  deleteByRealmClientScopesById1ProtocolMappersModelsById2Params: t.Object({
    realm: t.String(),
    id1: t.String(),
    id2: t.String(),
  }),
  getByRealmClientScopesById1Params: t.Object({ realm: t.String(), id1: t.String() }),
  putByRealmClientScopesById1Params: t.Object({ realm: t.String(), id1: t.String() }),
  deleteByRealmClientScopesById1Params: t.Object({ realm: t.String(), id1: t.String() }),
  postByRealmClientScopesById1ProtocolMappersAddModelsParams: t.Object({
    realm: t.String(),
    id1: t.String(),
  }),
  postByRealmClientScopesById1ProtocolMappersAddModelsBody: t.Array(
    ProtocolMapperRepresentationSchema,
  ),
  getByRealmClientScopesById1ProtocolMappersModelsParams: t.Object({
    realm: t.String(),
    id1: t.String(),
  }),
  getByRealmClientScopesById1ProtocolMappersModelsResponse2XX: t.Array(
    ProtocolMapperRepresentationSchema,
  ),
  postByRealmClientScopesById1ProtocolMappersModelsParams: t.Object({
    realm: t.String(),
    id1: t.String(),
  }),
  getByRealmClientScopesById1ProtocolMappersProtocolByProtocolParams: t.Object({
    realm: t.String(),
    id1: t.String(),
    protocol: t.String(),
  }),
  getByRealmClientScopesById1ProtocolMappersProtocolByProtocolResponse2XX: t.Array(
    ProtocolMapperRepresentationSchema,
  ),
  getByRealmClientScopesById1ScopeMappingsParams: t.Object({ realm: t.String(), id1: t.String() }),
  getByRealmClientScopesById1ScopeMappingsClientsByClientParams: t.Object({
    realm: t.String(),
    id1: t.String(),
    client: t.String(),
  }),
  getByRealmClientScopesById1ScopeMappingsClientsByClientResponse2XX:
    t.Array(RoleRepresentationSchema),
  postByRealmClientScopesById1ScopeMappingsClientsByClientParams: t.Object({
    realm: t.String(),
    id1: t.String(),
    client: t.String(),
  }),
  postByRealmClientScopesById1ScopeMappingsClientsByClientBody: t.Array(RoleRepresentationSchema),
  deleteByRealmClientScopesById1ScopeMappingsClientsByClientParams: t.Object({
    realm: t.String(),
    id1: t.String(),
    client: t.String(),
  }),
  deleteByRealmClientScopesById1ScopeMappingsClientsByClientBody: t.Array(RoleRepresentationSchema),
  getByRealmClientScopesById1ScopeMappingsClientsByClientAvailableParams: t.Object({
    realm: t.String(),
    id1: t.String(),
    client: t.String(),
  }),
  getByRealmClientScopesById1ScopeMappingsClientsByClientAvailableResponse2XX:
    t.Array(RoleRepresentationSchema),
  getByRealmClientScopesById1ScopeMappingsClientsByClientCompositeParams: t.Object({
    realm: t.String(),
    id1: t.String(),
    client: t.String(),
  }),
  getByRealmClientScopesById1ScopeMappingsClientsByClientCompositeResponse2XX:
    t.Array(RoleRepresentationSchema),
  getByRealmClientScopesById1ScopeMappingsRealmParams: t.Object({
    realm: t.String(),
    id1: t.String(),
  }),
  getByRealmClientScopesById1ScopeMappingsRealmResponse2XX: t.Array(RoleRepresentationSchema),
  postByRealmClientScopesById1ScopeMappingsRealmParams: t.Object({
    realm: t.String(),
    id1: t.String(),
  }),
  postByRealmClientScopesById1ScopeMappingsRealmBody: t.Array(RoleRepresentationSchema),
  deleteByRealmClientScopesById1ScopeMappingsRealmParams: t.Object({
    realm: t.String(),
    id1: t.String(),
  }),
  deleteByRealmClientScopesById1ScopeMappingsRealmBody: t.Array(RoleRepresentationSchema),
  getByRealmClientScopesById1ScopeMappingsRealmAvailableParams: t.Object({
    realm: t.String(),
    id1: t.String(),
  }),
  getByRealmClientScopesById1ScopeMappingsRealmAvailableResponse2XX:
    t.Array(RoleRepresentationSchema),
  getByRealmClientScopesById1ScopeMappingsRealmCompositeParams: t.Object({
    realm: t.String(),
    id1: t.String(),
  }),
  getByRealmClientScopesById1ScopeMappingsRealmCompositeResponse2XX:
    t.Array(RoleRepresentationSchema),
} as const

export type ClientScopesModel = {
  [k in keyof typeof ClientScopesModel]: UnwrapSchema<(typeof ClientScopesModel)[k]>
}
