import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AddonConfigProviderViewSchema,
  EnvVarSchema,
  NetworkGroupSchema,
  PeerSchema,
  Schema1Schema,
  WannabeEnvVarSchema,
  WannabeExternalPeerSchema,
  WannabeNetworkGroupSchema,
  WireGuardConfigurationSchema,
} from '../components'

const t = initTRPC.create()

export const v4Router = t.router({
  getV4AddonProvidersAddonMatomoAddonsMatomoId: t.procedure
    .input(type({ matomoId: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4AddonProvidersAddonMatomoTokenValidate: t.procedure
    .input(type({ 'keycloakToken?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4AddonProvidersConfigProviderAddonsConfigurationProviderId: t.procedure
    .input(type({ configurationProviderId: 'string' }))
    .output(AddonConfigProviderViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4AddonProvidersConfigProviderAddonsConfigurationProviderIdEnv: t.procedure
    .input(type({ configurationProviderId: 'string' }))
    .output(type(EnvVarSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4AddonProvidersConfigProviderAddonsConfigurationProviderIdEnv: t.procedure
    .input(type({ configurationProviderId: 'string', body: type(WannabeEnvVarSchema).array() }))
    .output(type(EnvVarSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NetworkgroupsOrganisationsOwnerIdNetworkgroups: t.procedure
    .input(type({ ownerId: 'string' }))
    .output(type(NetworkGroupSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NetworkgroupsOrganisationsOwnerIdNetworkgroups: t.procedure
    .input(type({ ownerId: 'string', body: WannabeNetworkGroupSchema }))
    .output(NetworkGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupId: t.procedure
    .input(type({ ownerId: 'string', networkGroupId: 'string' }))
    .output(NetworkGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupId: t.procedure
    .input(type({ ownerId: 'string', networkGroupId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdExternalPeers: t.procedure
    .input(type({ ownerId: 'string', networkGroupId: 'string', body: WannabeExternalPeerSchema }))
    .output(PeerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdExternalPeersPeerId:
    t.procedure
      .input(type({ ownerId: 'string', networkGroupId: 'string', peerId: 'string' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembers: t.procedure
    .input(type({ ownerId: 'string', networkGroupId: 'string' }))
    .output(type(Schema1Schema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembers: t.procedure
    .input(
      type({
        ownerId: 'string',
        networkGroupId: 'string',
        email: 'string',
        'job?': 'string',
        role: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersMemberId: t.procedure
    .input(type({ ownerId: 'string', networkGroupId: 'string', memberId: 'string' }))
    .output(Schema1Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersMemberId: t.procedure
    .input(type({ ownerId: 'string', networkGroupId: 'string', memberId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeers: t.procedure
    .input(type({ ownerId: 'string', networkGroupId: 'string' }))
    .output(type(PeerSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerId: t.procedure
    .input(type({ ownerId: 'string', networkGroupId: 'string', peerId: 'string' }))
    .output(PeerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerId: t.procedure
    .input(type({ ownerId: 'string', networkGroupId: 'string', peerId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdWireguardConfiguration:
    t.procedure
      .input(type({ ownerId: 'string', networkGroupId: 'string', peerId: 'string' }))
      .output(WireGuardConfigurationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdWireguardConfigurationStream:
    t.procedure
      .input(type({ ownerId: 'string', networkGroupId: 'string', peerId: 'string' }))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdStream: t.procedure
    .input(type({ ownerId: 'string', networkGroupId: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
