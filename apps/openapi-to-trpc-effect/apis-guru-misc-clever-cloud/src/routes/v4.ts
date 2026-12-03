import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(Schema.Struct({ matomoId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4AddonProvidersAddonMatomoTokenValidate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ keycloakToken: Schema.optionalKey(Schema.String) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4AddonProvidersConfigProviderAddonsConfigurationProviderId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ configurationProviderId: Schema.String })))
    .output(Schema.toStandardSchemaV1(AddonConfigProviderViewSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4AddonProvidersConfigProviderAddonsConfigurationProviderIdEnv: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ configurationProviderId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(EnvVarSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4AddonProvidersConfigProviderAddonsConfigurationProviderIdEnv: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          configurationProviderId: Schema.String,
          body: Schema.Array(WannabeEnvVarSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(EnvVarSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NetworkgroupsOrganisationsOwnerIdNetworkgroups: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ownerId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(NetworkGroupSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NetworkgroupsOrganisationsOwnerIdNetworkgroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ownerId: Schema.String, body: WannabeNetworkGroupSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NetworkGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ownerId: Schema.String, networkGroupId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NetworkGroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ownerId: Schema.String, networkGroupId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdExternalPeers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ownerId: Schema.String,
          networkGroupId: Schema.String,
          body: WannabeExternalPeerSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PeerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdExternalPeersPeerId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            ownerId: Schema.String,
            networkGroupId: Schema.String,
            peerId: Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ownerId: Schema.String, networkGroupId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema1Schema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ownerId: Schema.String,
          networkGroupId: Schema.String,
          email: Schema.String,
          job: Schema.optionalKey(Schema.String),
          role: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersMemberId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ownerId: Schema.String,
          networkGroupId: Schema.String,
          memberId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema1Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersMemberId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ownerId: Schema.String,
          networkGroupId: Schema.String,
          memberId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ownerId: Schema.String, networkGroupId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PeerSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ownerId: Schema.String,
          networkGroupId: Schema.String,
          peerId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PeerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ownerId: Schema.String,
          networkGroupId: Schema.String,
          peerId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdWireguardConfiguration:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            ownerId: Schema.String,
            networkGroupId: Schema.String,
            peerId: Schema.String,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(WireGuardConfigurationSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdWireguardConfigurationStream:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            ownerId: Schema.String,
            networkGroupId: Schema.String,
            peerId: Schema.String,
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdStream: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ownerId: Schema.String, networkGroupId: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
