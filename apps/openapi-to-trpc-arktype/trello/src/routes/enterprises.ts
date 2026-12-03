import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BoardFieldsSchema,
  ClaimableOrganizationsSchema,
  EnterpriseAdminSchema,
  EnterpriseAuditLogSchema,
  EnterpriseSchema,
  MemberFieldsSchema,
  MemberSchema,
  MembershipSchema,
  OrganizationFieldsSchema,
  OrganizationSchema,
  PendingOrganizationsSchema,
  TransferrableOrganizationSchema,
  TrelloIDSchema,
} from '../components'

const t = initTRPC.create()

export const enterprisesRouter = t.router({
  getEnterprisesId: t.procedure
    .input(
      type({
        id: TrelloIDSchema,
        'fields?': 'string',
        'members?': 'string',
        'member_fields?': 'string',
        'member_filter?': 'string',
        'member_sort?': 'string',
        'member_sortBy?': 'string',
        'member_sortOrder?': 'string',
        'member_startIndex?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'member_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'organizations?': 'string',
        'organization_fields?': 'string',
        'organization_paid_accounts?': 'boolean',
        'organization_memberships?': 'string',
      }),
    )
    .output(EnterpriseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnterprisesIdAuditlog: t.procedure
    .input(type({ id: TrelloIDSchema }))
    .output(type(EnterpriseAuditLogSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnterprisesIdAdmins: t.procedure
    .input(type({ id: TrelloIDSchema, 'fields?': 'string' }))
    .output(EnterpriseAdminSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnterprisesIdSignupUrl: t.procedure
    .input(
      type({
        id: TrelloIDSchema,
        'authenticate?': 'boolean',
        'confirmationAccepted?': 'boolean',
        'returnUrl?': 'string.url | null',
        'tosAccepted?': 'boolean',
      }),
    )
    .output(type({ 'signupUrl?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnterprisesIdMembersQuery: t.procedure
    .input(
      type({
        id: TrelloIDSchema,
        'licensed?': 'boolean',
        'deactivated?': 'boolean',
        'collaborator?': 'boolean',
        'managed?': 'boolean',
        'admin?': 'boolean',
        'activeSince?': 'string',
        'inactiveSince?': 'string',
        'search?': 'string',
        'cursor?': 'string',
      }),
    )
    .output(type(MembershipSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnterprisesIdMembers: t.procedure
    .input(
      type({
        id: TrelloIDSchema,
        'fields?': 'string',
        'filter?': 'string | null',
        'sort?': 'string',
        'sortBy?': 'string',
        'sortOrder?': "'ascending' | 'descending' | 'asc' | 'desc' | null",
        'startIndex?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 9999',
        'count?': 'string',
        'organization_fields?': 'string',
        'board_fields?': 'string',
      }),
    )
    .output(type(MemberSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnterprisesIdMembersIdMember: t.procedure
    .input(
      type({
        id: TrelloIDSchema,
        idMember: TrelloIDSchema,
        'fields?': 'string',
        'organization_fields?': 'string',
        'board_fields?': 'string',
      }),
    )
    .output(MemberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnterprisesIdTransferrableOrganizationIdOrganization: t.procedure
    .input(type({ id: TrelloIDSchema, idOrganization: TrelloIDSchema }))
    .output(TransferrableOrganizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnterprisesIdTransferrableBulkIdOrganizations: t.procedure
    .input(type({ id: TrelloIDSchema, idOrganizations: type(OrganizationSchema).array() }))
    .output(type(TransferrableOrganizationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEnterprisesIdEnterpriseJoinRequestBulk: t.procedure
    .input(type({ id: TrelloIDSchema, idOrganizations: type(OrganizationSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnterprisesIdClaimableOrganizations: t.procedure
    .input(
      type({
        id: TrelloIDSchema,
        'limit?': 'number.integer',
        'cursor?': 'string',
        'name?': 'string',
        'activeSince?': 'string',
        'inactiveSince?': 'string',
      }),
    )
    .output(ClaimableOrganizationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnterprisesIdPendingOrganizations: t.procedure
    .input(type({ id: TrelloIDSchema, 'activeSince?': 'string', 'inactiveSince?': 'string' }))
    .output(type(PendingOrganizationsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnterprisesIdTokens: t.procedure
    .input(type({ id: 'string', 'expiration?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnterprisesIdOrganizations: t.procedure
    .input(
      type({
        id: TrelloIDSchema,
        'fields?': OrganizationFieldsSchema,
        'filter?': 'string',
        'startIndex?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 9999',
        'count?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 100',
      }),
    )
    .output(type(OrganizationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEnterprisesIdOrganizations: t.procedure
    .input(type({ id: TrelloIDSchema, idOrganization: 'string' }))
    .output(type(OrganizationSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEnterprisesIdMembersIdMemberLicensed: t.procedure
    .input(type({ id: TrelloIDSchema, idMember: TrelloIDSchema, value: 'boolean' }))
    .output(MemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEnterprisesIdMembersIdMemberDeactivated: t.procedure
    .input(
      type({
        id: TrelloIDSchema,
        idMember: TrelloIDSchema,
        value: 'boolean',
        'fields?': MemberFieldsSchema,
        'organization_fields?': OrganizationFieldsSchema,
        'board_fields?': BoardFieldsSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEnterprisesIdAdminsIdMember: t.procedure
    .input(type({ id: TrelloIDSchema, idMember: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEnterprisesIdAdminsIdMember: t.procedure
    .input(type({ id: TrelloIDSchema, idMember: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEnterprisesIdOrganizationsIdOrg: t.procedure
    .input(type({ id: TrelloIDSchema, idOrg: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnterprisesIdOrganizationsBulkIdOrganizations: t.procedure
    .input(type({ id: TrelloIDSchema, idOrganizations: type(OrganizationSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
