import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const organizationsRouter = t.router({
  postOrganizations: t.procedure
    .input(
      type({
        key: 'string',
        token: 'string',
        'desc?': type('string').describe('a string with a length from 0 to 16384'),
        'displayName?': type('string').describe(
          'A string with a length of at least 1.  Cannot begin or end with a space.',
        ),
        'name?': type('string').describe('a string with a length from 0 to 16384'),
        'prefs/associatedDomain?': type('string').describe(
          'The google apps domain to link this org to.',
        ),
        'prefs/boardVisibilityRestrict/org?': type('string').describe('One of: admin, none or org'),
        'prefs/boardVisibilityRestrict/private?': type('string').describe(
          'One of: admin, none or org',
        ),
        'prefs/boardVisibilityRestrict/public?': type('string').describe(
          'One of: admin, none or org',
        ),
        'prefs/externalMembersDisabled?': type('string').describe(' true or false'),
        'prefs/googleAppsVersion?': type('string').describe('a number from 1 to 2'),
        'prefs/orgInviteRestrict?': type('string').describe(
          'An email address with optional expansion tokens',
        ),
        'prefs/permissionLevel?': type('string').describe('One of: private or public'),
        'website?': type('string').describe('A URL starting with http:// or https:// or null'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdOrg: t.procedure
    .input(
      type({
        idOrg: 'string',
        'actions?': 'string',
        'actions_entities?': 'string',
        'actions_display?': 'string',
        'actions_limit?': 'string',
        'action_fields?': 'string',
        'memberships?': 'string',
        'memberships_member?': 'string',
        'memberships_member_fields?': 'string',
        'members?': 'string',
        'member_fields?': 'string',
        'member_activity?': 'string',
        'membersInvited?': 'string',
        'membersInvited_fields?': 'string',
        'boards?': 'string',
        'board_fields?': 'string',
        'board_actions?': 'string',
        'board_actions_entities?': 'string',
        'board_actions_display?': 'string',
        'board_actions_format?': 'string',
        'board_actions_since?': 'string',
        'board_actions_limit?': 'string',
        'board_action_fields?': 'string',
        'board_lists?': 'string',
        'paid_account?': 'string',
        'fields?': 'string',
        key: 'string',
        token: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdOrg: t.procedure
    .input(
      type({
        idOrg: 'string',
        key: 'string',
        token: 'string',
        'desc?': type('string').describe('a string with a length from 0 to 16384'),
        'displayName?': type('string').describe(
          'A string with a length of at least 1.  Cannot begin or end with a space.',
        ),
        'name?': type('string').describe('a string with a length from 0 to 16384'),
        'prefs/associatedDomain?': type('string').describe(
          'The google apps domain to link this org to.',
        ),
        'prefs/boardVisibilityRestrict/org?': type('string').describe('One of: admin, none or org'),
        'prefs/boardVisibilityRestrict/private?': type('string').describe(
          'One of: admin, none or org',
        ),
        'prefs/boardVisibilityRestrict/public?': type('string').describe(
          'One of: admin, none or org',
        ),
        'prefs/externalMembersDisabled?': type('string').describe(' true or false'),
        'prefs/googleAppsVersion?': type('string').describe('a number from 1 to 2'),
        'prefs/orgInviteRestrict?': type('string').describe(
          'An email address with optional expansion tokens',
        ),
        'prefs/permissionLevel?': type('string').describe('One of: private or public'),
        'website?': type('string').describe('A URL starting with http:// or https:// or null'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsIdOrg: t.procedure
    .input(type({ idOrg: 'string', key: 'string', token: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdOrgActions: t.procedure
    .input(
      type({
        idOrg: 'string',
        'entities?': 'string',
        'display?': 'string',
        'filter?': 'string',
        'fields?': 'string',
        'limit?': 'string',
        'format?': 'string',
        'since?': 'string',
        'before?': 'string',
        'page?': 'string',
        'idModels?': 'string',
        'member?': 'string',
        'member_fields?': 'string',
        'memberCreator?': 'string',
        'memberCreator_fields?': 'string',
        key: 'string',
        token: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdOrgBoards: t.procedure
    .input(
      type({
        idOrg: 'string',
        'filter?': 'string',
        'fields?': 'string',
        'actions?': 'string',
        'actions_entities?': 'string',
        'actions_limit?': 'string',
        'actions_format?': 'string',
        'actions_since?': 'string',
        'action_fields?': 'string',
        'memberships?': 'string',
        'organization?': 'string',
        'organization_fields?': 'string',
        'lists?': 'string',
        key: 'string',
        token: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdOrgBoardsFilter: t.procedure
    .input(type({ idOrg: 'string', filter: 'string', key: 'string', token: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdOrgDeltas: t.procedure
    .input(
      type({
        idOrg: 'string',
        tags: 'string',
        ixLastUpdate: 'string',
        key: 'string',
        token: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdOrgDesc: t.procedure
    .input(
      type({
        idOrg: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe('a string with a length from 0 to 16384'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdOrgDisplayName: t.procedure
    .input(
      type({
        idOrg: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe(
          'A string with a length of at least 1.  Cannot begin or end with a space.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsIdOrgLogo: t.procedure
    .input(
      type({
        idOrg: 'string',
        key: 'string',
        token: 'string',
        'file?': type('string').describe('A file'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsIdOrgLogo: t.procedure
    .input(type({ idOrg: 'string', key: 'string', token: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdOrgMembers: t.procedure
    .input(
      type({
        idOrg: 'string',
        'filter?': 'string',
        'fields?': 'string',
        'activity?': 'string',
        key: 'string',
        token: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdOrgMembers: t.procedure
    .input(
      type({
        idOrg: 'string',
        key: 'string',
        token: 'string',
        'email?': type('string').describe('An email address'),
        'fullName?': type('string').describe(
          'A string with a length of at least 1.  Cannot begin or end with a space.',
        ),
        'type?': type('string').describe('One of: admin, normal or observer'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdOrgMembersFilter: t.procedure
    .input(type({ idOrg: 'string', filter: 'string', key: 'string', token: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdOrgMembersIdMember: t.procedure
    .input(
      type({
        idOrg: 'string',
        idMember: 'string',
        key: 'string',
        token: 'string',
        'email?': type('string').describe('An email address'),
        'fullName?': type('string').describe(
          'A string with a length of at least 1.  Cannot begin or end with a space.',
        ),
        'type?': type('string').describe('One of: admin, normal or observer'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsIdOrgMembersIdMember: t.procedure
    .input(type({ idOrg: 'string', idMember: 'string', key: 'string', token: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsIdOrgMembersIdMemberAll: t.procedure
    .input(type({ idOrg: 'string', idMember: 'string', key: 'string', token: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdOrgMembersIdMemberCards: t.procedure
    .input(
      type({
        idOrg: 'string',
        idMember: 'string',
        'actions?': 'string',
        'attachments?': 'string',
        'attachment_fields?': 'string',
        'members?': 'string',
        'member_fields?': 'string',
        'checkItemStates?': 'string',
        'checklists?': 'string',
        'board?': 'string',
        'board_fields?': 'string',
        'list?': 'string',
        'list_fields?': 'string',
        'filter?': 'string',
        'fields?': 'string',
        key: 'string',
        token: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdOrgMembersIdMemberDeactivated: t.procedure
    .input(
      type({
        idOrg: 'string',
        idMember: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe(' true or false'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdOrgMembersInvited: t.procedure
    .input(type({ idOrg: 'string', 'fields?': 'string', key: 'string', token: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdOrgMembersInvitedField: t.procedure
    .input(type({ idOrg: 'string', field: 'string', key: 'string', token: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdOrgMemberships: t.procedure
    .input(
      type({
        idOrg: 'string',
        'filter?': 'string',
        'member?': 'string',
        'member_fields?': 'string',
        key: 'string',
        token: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdOrgMembershipsIdMembership: t.procedure
    .input(
      type({
        idOrg: 'string',
        idMembership: 'string',
        'member?': 'string',
        'member_fields?': 'string',
        key: 'string',
        token: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdOrgMembershipsIdMembership: t.procedure
    .input(
      type({
        idOrg: 'string',
        idMembership: 'string',
        key: 'string',
        token: 'string',
        'member_fields?': type('string').describe(
          'all or a comma-separated list of: avatarHash, bio, bioData, confirmed, fullName, idPremOrgsAdmin, initials, memberType, products, status, url or username',
        ),
        'type?': type('string').describe('One of: admin, normal or observer'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdOrgName: t.procedure
    .input(
      type({
        idOrg: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe(
          'A string with a length of at least 3.  Only lowercase letters, underscores, and numbers are allowed.  Must be unique.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdOrgPrefsAssociatedDomain: t.procedure
    .input(
      type({
        idOrg: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe('The google apps domain to link this org to.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsIdOrgPrefsAssociatedDomain: t.procedure
    .input(type({ idOrg: 'string', key: 'string', token: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdOrgPrefsBoardVisibilityRestrictOrg: t.procedure
    .input(
      type({
        idOrg: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe('One of: admin, none or org'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdOrgPrefsBoardVisibilityRestrictPrivate: t.procedure
    .input(
      type({
        idOrg: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe('One of: admin, none or org'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdOrgPrefsBoardVisibilityRestrictPublic: t.procedure
    .input(
      type({
        idOrg: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe('One of: admin, none or org'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdOrgPrefsExternalMembersDisabled: t.procedure
    .input(
      type({
        idOrg: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe(' true or false'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdOrgPrefsGoogleAppsVersion: t.procedure
    .input(
      type({
        idOrg: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe('a number from 1 to 2'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdOrgPrefsOrgInviteRestrict: t.procedure
    .input(
      type({
        idOrg: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe('An email address with optional expansion tokens'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsIdOrgPrefsOrgInviteRestrict: t.procedure
    .input(type({ idOrg: 'string', value: 'string', key: 'string', token: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdOrgPrefsPermissionLevel: t.procedure
    .input(
      type({
        idOrg: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe('One of: private or public'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsIdOrgWebsite: t.procedure
    .input(
      type({
        idOrg: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe('A URL starting with http:// or https:// or null'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdOrgField: t.procedure
    .input(type({ idOrg: 'string', field: 'string', key: 'string', token: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
