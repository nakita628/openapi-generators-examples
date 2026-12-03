import { t, type UnwrapSchema } from 'elysia'
import {
  EnvVarSchema,
  NetworkGroupSchema,
  PeerSchema,
  WannabeEnvVarSchema,
  Schema1Schema,
} from '../../components/schemas'

export const V4Model = {
  getMatomoParams: t.Object({ matomoId: t.String() }),
  getMatomoKTokenValidationQuery: t.Object({ keycloakToken: t.Optional(t.String()) }),
  getConfigProviderParams: t.Object({ configurationProviderId: t.String() }),
  getConfigProviderEnvParams: t.Object({ configurationProviderId: t.String() }),
  getConfigProviderEnvResponse200: t.Array(EnvVarSchema),
  updateConfigProviderEnvParams: t.Object({ configurationProviderId: t.String() }),
  updateConfigProviderEnvBody: t.Array(WannabeEnvVarSchema),
  updateConfigProviderEnvResponse200: t.Array(EnvVarSchema),
  listNetworkGroupsParams: t.Object({ ownerId: t.String() }),
  listNetworkGroupsResponse200: t.Array(NetworkGroupSchema),
  createNetworkGroupParams: t.Object({ ownerId: t.String() }),
  getNetworkGroupParams: t.Object({ ownerId: t.String(), networkGroupId: t.String() }),
  deleteNetworkGroupParams: t.Object({ ownerId: t.String(), networkGroupId: t.String() }),
  createNetworkGroupExternalPeerParams: t.Object({
    ownerId: t.String(),
    networkGroupId: t.String(),
  }),
  deleteNetworkGroupExternalPeerParams: t.Object({
    ownerId: t.String(),
    networkGroupId: t.String(),
    peerId: t.String(),
  }),
  listNetworkGroupMembersParams: t.Object({ ownerId: t.String(), networkGroupId: t.String() }),
  listNetworkGroupMembersResponse200: t.Array(Schema1Schema),
  createNetworkGroupMemberParams: t.Object({ ownerId: t.String(), networkGroupId: t.String() }),
  getNetworkGroupMemberParams: t.Object({
    ownerId: t.String(),
    networkGroupId: t.String(),
    memberId: t.String(),
  }),
  deleteNetworkGroupMemberParams: t.Object({
    ownerId: t.String(),
    networkGroupId: t.String(),
    memberId: t.String(),
  }),
  listNetworkGroupPeersParams: t.Object({ ownerId: t.String(), networkGroupId: t.String() }),
  listNetworkGroupPeersResponse200: t.Array(PeerSchema),
  getNetworkGroupPeerParams: t.Object({
    ownerId: t.String(),
    networkGroupId: t.String(),
    peerId: t.String(),
  }),
  deleteNetworkGroupPeerParams: t.Object({
    ownerId: t.String(),
    networkGroupId: t.String(),
    peerId: t.String(),
  }),
  getNetworkGroupWireGuardConfigurationParams: t.Object({
    ownerId: t.String(),
    networkGroupId: t.String(),
    peerId: t.String(),
  }),
  getNetworkGroupWireGuardConfigurationStreamParams: t.Object({
    ownerId: t.String(),
    networkGroupId: t.String(),
    peerId: t.String(),
  }),
  getNetworkGroupStreamParams: t.Object({ ownerId: t.String(), networkGroupId: t.String() }),
} as const

export type V4Model = { [k in keyof typeof V4Model]: UnwrapSchema<(typeof V4Model)[k]> }
