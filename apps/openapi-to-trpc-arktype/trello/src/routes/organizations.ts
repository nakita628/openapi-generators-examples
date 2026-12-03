import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ActionSchema,
  BoardFieldsSchema,
  BoardSchema,
  ExportSchema,
  MemberSchema,
  MembershipsSchema,
  OrganizationFieldsSchema,
  OrganizationSchema,
  PluginDataSchema,
  TagSchema,
  TrelloIDSchema,
} from '../components'

const t = initTRPC.create()

export const organizationsRouter = t.router({
  postOrganizations: t.procedure
    .input(
      type({
        displayName: 'string',
        'desc?': 'string',
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'),
        ),
        'website?': 'string.url',
      }),
    )
    .output(OrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsId: t.procedure
    .input(type({ id: TrelloIDSchema }))
    .output(OrganizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsId: t.procedure
    .input(
      type({
        id: TrelloIDSchema,
        'name?': 'string',
        'displayName?': 'string',
        'desc?': 'string',
        'website?': 'string',
        'prefs/associatedDomain?': 'string',
        'prefs/externalMembersDisabled?': 'boolean',
        'prefs/googleAppsVersion?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'prefs/boardVisibilityRestrict/org?': 'string',
        'prefs/boardVisibilityRestrict/private?': 'string',
        'prefs/boardVisibilityRestrict/public?': 'string',
        'prefs/orgInviteRestrict?': 'string',
        'prefs/permissionLevel?': 'string',
      }),
    )
    .output(OrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsId: t.procedure.input(type({ id: TrelloIDSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOrganizationsIdField: t.procedure
    .input(type({ id: TrelloIDSchema, field: OrganizationFieldsSchema }))
    .output(OrganizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdActions: t.procedure
    .input(type({ id: TrelloIDSchema }))
    .output(type(ActionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdBoards: t.procedure
    .input(
      type({
        id: TrelloIDSchema,
        'filter?': "'all' | 'open' | 'closed' | 'members' | 'organization' | 'public'",
        'fields?': BoardFieldsSchema,
      }),
    )
    .output(type(BoardSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdExports: t.procedure
    .input(type({ id: TrelloIDSchema }))
    .output(type(ExportSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsIdExports: t.procedure
    .input(type({ id: TrelloIDSchema, 'attachments?': 'boolean' }))
    .output(ExportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdMembers: t.procedure
    .input(type({ id: TrelloIDSchema }))
    .output(type(MemberSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdMembers: t.procedure
    .input(
      type({
        id: TrelloIDSchema,
        email: 'string.email',
        fullName: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'type?': "'admin' | 'normal'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdMemberships: t.procedure
    .input(
      type({
        id: TrelloIDSchema,
        'filter?': "'all' | 'active' | 'admin' | 'deactivated' | 'me' | 'normal'",
        'member?': 'boolean',
      }),
    )
    .output(type(MembershipsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdMembershipsIdMembership: t.procedure
    .input(type({ id: TrelloIDSchema, idMembership: TrelloIDSchema, 'member?': 'boolean' }))
    .output(MembershipsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdPluginData: t.procedure
    .input(type({ id: TrelloIDSchema }))
    .output(type(PluginDataSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdTags: t.procedure
    .input(type({ id: type('string').or(TrelloIDSchema) }))
    .output(type(TagSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsIdTags: t.procedure
    .input(type({ id: type('string').or(TrelloIDSchema) }))
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdMembersIdMember: t.procedure
    .input(
      type({
        id: TrelloIDSchema,
        idMember: type('string').or(TrelloIDSchema),
        type: "'admin' | 'normal'",
      }),
    )
    .output(MemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsIdMembersIdMember: t.procedure
    .input(
      type({
        id: type(TrelloIDSchema).or(type('string').describe('Name of the organization')),
        idMember: TrelloIDSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdMembersIdMemberDeactivated: t.procedure
    .input(
      type({ id: TrelloIDSchema, idMember: type(TrelloIDSchema).or('string'), value: 'boolean' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsIdLogo: t.procedure
    .input(type({ id: TrelloIDSchema, 'file?': 'File' }))
    .output(OrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsIdLogo: t.procedure.input(type({ id: TrelloIDSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteOrganizationsIdMembersIdMemberAll: t.procedure
    .input(type({ id: TrelloIDSchema, idMember: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsIdPrefsAssociatedDomain: t.procedure
    .input(type({ id: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsIdPrefsOrgInviteRestrict: t.procedure
    .input(type({ id: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsIdTagsIdTag: t.procedure
    .input(type({ id: 'string', idTag: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdNewBillableGuestsIdBoard: t.procedure
    .input(type({ id: TrelloIDSchema, idBoard: TrelloIDSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
