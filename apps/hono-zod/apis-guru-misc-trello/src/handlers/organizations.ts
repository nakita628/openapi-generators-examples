import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  OrganizationsSchema,
  OrganizationsDescSchema,
  OrganizationsDisplayNameSchema,
  OrganizationsLogoSchema,
  OrganizationsMembersSchema,
  OrganizationsMembersDeactivatedSchema,
  OrganizationsMembershipsSchema,
  OrganizationsNameSchema,
  OrganizationsWebsiteSchema,
  PrefsAssociatedDomainSchema,
  PrefsBoardVisibilityRestrictSchema,
  PrefsExternalMembersDisabledSchema,
  PrefsGoogleAppsVersionSchema,
  PrefsOrgInviteRestrictSchema,
  PrefsPermissionLevelSchema,
} from '../components'

export const organizationsHandler = new Hono()
  .post(
    '/organizations',
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', OrganizationsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:idOrg',
    sValidator('param', z.object({ idOrg: z.string() })),
    sValidator(
      'query',
      z.object({
        actions: z.string().exactOptional(),
        actions_entities: z.string().exactOptional(),
        actions_display: z.string().exactOptional(),
        actions_limit: z.string().default('50').exactOptional(),
        action_fields: z.string().default('all').exactOptional(),
        memberships: z.string().default('none').exactOptional(),
        memberships_member: z.string().exactOptional(),
        memberships_member_fields: z.string().default('fullName and username').exactOptional(),
        members: z.string().default('none').exactOptional(),
        member_fields: z
          .string()
          .default('avatarHash, fullName, initials, username and confirmed')
          .exactOptional(),
        member_activity: z.string().exactOptional(),
        membersInvited: z.string().default('none').exactOptional(),
        membersInvited_fields: z
          .string()
          .default('avatarHash, initials, fullName and username')
          .exactOptional(),
        boards: z.string().default('none').exactOptional(),
        board_fields: z.string().default('all').exactOptional(),
        board_actions: z.string().exactOptional(),
        board_actions_entities: z.string().exactOptional(),
        board_actions_display: z.string().exactOptional(),
        board_actions_format: z.string().default('list').exactOptional(),
        board_actions_since: z.string().exactOptional(),
        board_actions_limit: z.string().default('50').exactOptional(),
        board_action_fields: z.string().default('all').exactOptional(),
        board_lists: z.string().default('none').exactOptional(),
        paid_account: z.string().exactOptional(),
        fields: z
          .string()
          .default(
            'name, displayName, desc, descData, url, website, logoHash, products and powerUps',
          )
          .exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:idOrg',
    sValidator('param', z.object({ idOrg: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', OrganizationsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:idOrg',
    sValidator('param', z.object({ idOrg: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:idOrg/actions',
    sValidator('param', z.object({ idOrg: z.string() })),
    sValidator(
      'query',
      z.object({
        entities: z.string().exactOptional(),
        display: z.string().exactOptional(),
        filter: z.string().default('all').exactOptional(),
        fields: z.string().default('all').exactOptional(),
        limit: z.string().default('50').exactOptional(),
        format: z.string().default('list').exactOptional(),
        since: z.string().exactOptional(),
        before: z.string().exactOptional(),
        page: z.string().default('0').exactOptional(),
        idModels: z.string().exactOptional(),
        member: z.string().exactOptional(),
        member_fields: z
          .string()
          .default('avatarHash, fullName, initials and username')
          .exactOptional(),
        memberCreator: z.string().exactOptional(),
        memberCreator_fields: z
          .string()
          .default('avatarHash, fullName, initials and username')
          .exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:idOrg/boards',
    sValidator('param', z.object({ idOrg: z.string() })),
    sValidator(
      'query',
      z.object({
        filter: z.string().default('all').exactOptional(),
        fields: z.string().default('all').exactOptional(),
        actions: z.string().exactOptional(),
        actions_entities: z.string().exactOptional(),
        actions_limit: z.string().default('50').exactOptional(),
        actions_format: z.string().default('list').exactOptional(),
        actions_since: z.string().exactOptional(),
        action_fields: z.string().default('all').exactOptional(),
        memberships: z.string().default('none').exactOptional(),
        organization: z.string().exactOptional(),
        organization_fields: z.string().default('name and displayName').exactOptional(),
        lists: z.string().default('none').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:idOrg/boards/:filter',
    sValidator('param', z.object({ idOrg: z.string(), filter: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:idOrg/deltas',
    sValidator('param', z.object({ idOrg: z.string() })),
    sValidator(
      'query',
      z.object({ tags: z.string(), ixLastUpdate: z.string(), key: z.string(), token: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:idOrg/desc',
    sValidator('param', z.object({ idOrg: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', OrganizationsDescSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:idOrg/displayName',
    sValidator('param', z.object({ idOrg: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', OrganizationsDisplayNameSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:idOrg/logo',
    sValidator('param', z.object({ idOrg: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', OrganizationsLogoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:idOrg/logo',
    sValidator('param', z.object({ idOrg: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:idOrg/members',
    sValidator('param', z.object({ idOrg: z.string() })),
    sValidator(
      'query',
      z.object({
        filter: z.string().default('all').exactOptional(),
        fields: z.string().default('fullName and username').exactOptional(),
        activity: z.string().exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:idOrg/members',
    sValidator('param', z.object({ idOrg: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', OrganizationsMembersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:idOrg/members/:filter',
    sValidator('param', z.object({ idOrg: z.string(), filter: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:idOrg/members/:idMember',
    sValidator('param', z.object({ idOrg: z.string(), idMember: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', OrganizationsMembersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:idOrg/members/:idMember',
    sValidator('param', z.object({ idOrg: z.string(), idMember: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:idOrg/members/:idMember/all',
    sValidator('param', z.object({ idOrg: z.string(), idMember: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:idOrg/members/:idMember/cards',
    sValidator('param', z.object({ idOrg: z.string(), idMember: z.string() })),
    sValidator(
      'query',
      z.object({
        actions: z.string().exactOptional(),
        attachments: z.string().exactOptional(),
        attachment_fields: z.string().default('all').exactOptional(),
        members: z.string().exactOptional(),
        member_fields: z
          .string()
          .default('avatarHash, fullName, initials and username')
          .exactOptional(),
        checkItemStates: z.string().exactOptional(),
        checklists: z.string().default('none').exactOptional(),
        board: z.string().exactOptional(),
        board_fields: z
          .string()
          .default('name, desc, closed, idOrganization, pinned, url and prefs')
          .exactOptional(),
        list: z.string().exactOptional(),
        list_fields: z.string().default('all').exactOptional(),
        filter: z.string().default('visible').exactOptional(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:idOrg/members/:idMember/deactivated',
    sValidator('param', z.object({ idOrg: z.string(), idMember: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', OrganizationsMembersDeactivatedSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:idOrg/membersInvited',
    sValidator('param', z.object({ idOrg: z.string() })),
    sValidator(
      'query',
      z.object({
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:idOrg/membersInvited/:field',
    sValidator('param', z.object({ idOrg: z.string(), field: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:idOrg/memberships',
    sValidator('param', z.object({ idOrg: z.string() })),
    sValidator(
      'query',
      z.object({
        filter: z.string().default('all').exactOptional(),
        member: z.string().exactOptional(),
        member_fields: z.string().default('fullName and username').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:idOrg/memberships/:idMembership',
    sValidator('param', z.object({ idOrg: z.string(), idMembership: z.string() })),
    sValidator(
      'query',
      z.object({
        member: z.string().exactOptional(),
        member_fields: z.string().default('fullName and username').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:idOrg/memberships/:idMembership',
    sValidator('param', z.object({ idOrg: z.string(), idMembership: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', OrganizationsMembershipsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:idOrg/name',
    sValidator('param', z.object({ idOrg: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', OrganizationsNameSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:idOrg/prefs/associatedDomain',
    sValidator('param', z.object({ idOrg: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', PrefsAssociatedDomainSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:idOrg/prefs/associatedDomain',
    sValidator('param', z.object({ idOrg: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:idOrg/prefs/boardVisibilityRestrict/org',
    sValidator('param', z.object({ idOrg: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', PrefsBoardVisibilityRestrictSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:idOrg/prefs/boardVisibilityRestrict/private',
    sValidator('param', z.object({ idOrg: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', PrefsBoardVisibilityRestrictSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:idOrg/prefs/boardVisibilityRestrict/public',
    sValidator('param', z.object({ idOrg: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', PrefsBoardVisibilityRestrictSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:idOrg/prefs/externalMembersDisabled',
    sValidator('param', z.object({ idOrg: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', PrefsExternalMembersDisabledSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:idOrg/prefs/googleAppsVersion',
    sValidator('param', z.object({ idOrg: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', PrefsGoogleAppsVersionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:idOrg/prefs/orgInviteRestrict',
    sValidator('param', z.object({ idOrg: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', PrefsOrgInviteRestrictSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:idOrg/prefs/orgInviteRestrict',
    sValidator('param', z.object({ idOrg: z.string() })),
    sValidator('query', z.object({ value: z.string(), key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:idOrg/prefs/permissionLevel',
    sValidator('param', z.object({ idOrg: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', PrefsPermissionLevelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:idOrg/website',
    sValidator('param', z.object({ idOrg: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', OrganizationsWebsiteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:idOrg/:field',
    sValidator('param', z.object({ idOrg: z.string(), field: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
