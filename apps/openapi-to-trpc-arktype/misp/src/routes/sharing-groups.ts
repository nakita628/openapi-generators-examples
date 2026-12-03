import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  OrganisationIdSchema,
  OrganisationSchema,
  ServerIdSchema,
  SharingGroupIdSchema,
  SharingGroupListItemSchema,
  SharingGroupNoIdSchema,
  SharingGroupOrganisationSchema,
  SharingGroupSchema,
  SharingGroupServerIdSchema,
  SharingGroupServerSchema,
  UUIDSchema,
} from '../components'

const t = initTRPC.create()

export const sharingGroupsRouter = t.router({
  postSharingGroupsAdd: t.procedure
    .input(SharingGroupNoIdSchema)
    .output(
      type({
        'SharingGroup?': SharingGroupSchema,
        'Organisation?': OrganisationSchema,
        'SharingGroupOrg?': type(SharingGroupOrganisationSchema).array(),
        'SharingGroupServer?': type(SharingGroupServerSchema).array(),
        'editable?': 'boolean',
        'deletable?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSharingGroupsEditSharingGroupId: t.procedure
    .input(
      type({ sharingGroupId: type(SharingGroupIdSchema).or(UUIDSchema), body: SharingGroupSchema }),
    )
    .output(
      type({
        'SharingGroup?': SharingGroupSchema,
        'Organisation?': OrganisationSchema,
        'SharingGroupOrg?': type(SharingGroupOrganisationSchema).array(),
        'SharingGroupServer?': type(SharingGroupServerSchema).array(),
        'editable?': 'boolean',
        'deletable?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSharingGroupsDeleteSharingGroupId: t.procedure
    .input(type({ sharingGroupId: type(SharingGroupIdSchema).or(UUIDSchema) }))
    .output(
      type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharingGroups: t.procedure
    .output(type({ 'response?': type(SharingGroupListItemSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharingGroupsViewSharingGroupId: t.procedure
    .input(type({ sharingGroupId: type(SharingGroupIdSchema).or(UUIDSchema) }))
    .output(
      type({
        'SharingGroup?': SharingGroupSchema,
        'Organisation?': OrganisationSchema,
        'SharingGroupOrg?': type(SharingGroupOrganisationSchema).array(),
        'SharingGroupServer?': type(SharingGroupServerSchema).array(),
        'editable?': 'boolean',
        'deletable?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSharingGroupsAddOrgSharingGroupIdOrganisationId: t.procedure
    .input(
      type({
        sharingGroupId: type(SharingGroupIdSchema).or(UUIDSchema),
        organisationId: type(OrganisationIdSchema).or(UUIDSchema),
      }),
    )
    .output(
      type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSharingGroupsRemoveOrgSharingGroupIdOrganisationId: t.procedure
    .input(
      type({
        sharingGroupId: type(SharingGroupIdSchema).or(UUIDSchema),
        organisationId: type(OrganisationIdSchema).or(UUIDSchema),
      }),
    )
    .output(
      type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSharingGroupsAddServerSharingGroupIdServerId: t.procedure
    .input(
      type({
        sharingGroupId: type(SharingGroupIdSchema).or(UUIDSchema),
        serverId: type(ServerIdSchema).or(UUIDSchema),
      }),
    )
    .output(
      type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSharingGroupsRemoveServerSharingGroupServerIdServerId: t.procedure
    .input(
      type({
        sharingGroupServerId: SharingGroupServerIdSchema,
        serverId: type(ServerIdSchema).or(UUIDSchema),
      }),
    )
    .output(
      type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
