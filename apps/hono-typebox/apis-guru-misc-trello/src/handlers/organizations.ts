import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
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
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', OrganizationsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:idOrg',
    tbValidator('param', Type.Object({ idOrg: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        actions: Type.Optional(Type.String()),
        actions_entities: Type.Optional(Type.String()),
        actions_display: Type.Optional(Type.String()),
        actions_limit: Type.Optional(Type.String({ default: '50' })),
        action_fields: Type.Optional(Type.String({ default: 'all' })),
        memberships: Type.Optional(Type.String({ default: 'none' })),
        memberships_member: Type.Optional(Type.String()),
        memberships_member_fields: Type.Optional(Type.String({ default: 'fullName and username' })),
        members: Type.Optional(Type.String({ default: 'none' })),
        member_fields: Type.Optional(
          Type.String({ default: 'avatarHash, fullName, initials, username and confirmed' }),
        ),
        member_activity: Type.Optional(Type.String()),
        membersInvited: Type.Optional(Type.String({ default: 'none' })),
        membersInvited_fields: Type.Optional(
          Type.String({ default: 'avatarHash, initials, fullName and username' }),
        ),
        boards: Type.Optional(Type.String({ default: 'none' })),
        board_fields: Type.Optional(Type.String({ default: 'all' })),
        board_actions: Type.Optional(Type.String()),
        board_actions_entities: Type.Optional(Type.String()),
        board_actions_display: Type.Optional(Type.String()),
        board_actions_format: Type.Optional(Type.String({ default: 'list' })),
        board_actions_since: Type.Optional(Type.String()),
        board_actions_limit: Type.Optional(Type.String({ default: '50' })),
        board_action_fields: Type.Optional(Type.String({ default: 'all' })),
        board_lists: Type.Optional(Type.String({ default: 'none' })),
        paid_account: Type.Optional(Type.String()),
        fields: Type.Optional(
          Type.String({
            default:
              'name, displayName, desc, descData, url, website, logoHash, products and powerUps',
          }),
        ),
        key: Type.String(),
        token: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:idOrg',
    tbValidator('param', Type.Object({ idOrg: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', OrganizationsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:idOrg',
    tbValidator('param', Type.Object({ idOrg: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:idOrg/actions',
    tbValidator('param', Type.Object({ idOrg: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        entities: Type.Optional(Type.String()),
        display: Type.Optional(Type.String()),
        filter: Type.Optional(Type.String({ default: 'all' })),
        fields: Type.Optional(Type.String({ default: 'all' })),
        limit: Type.Optional(Type.String({ default: '50' })),
        format: Type.Optional(Type.String({ default: 'list' })),
        since: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
        page: Type.Optional(Type.String({ default: '0' })),
        idModels: Type.Optional(Type.String()),
        member: Type.Optional(Type.String()),
        member_fields: Type.Optional(
          Type.String({ default: 'avatarHash, fullName, initials and username' }),
        ),
        memberCreator: Type.Optional(Type.String()),
        memberCreator_fields: Type.Optional(
          Type.String({ default: 'avatarHash, fullName, initials and username' }),
        ),
        key: Type.String(),
        token: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:idOrg/boards',
    tbValidator('param', Type.Object({ idOrg: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ default: 'all' })),
        fields: Type.Optional(Type.String({ default: 'all' })),
        actions: Type.Optional(Type.String()),
        actions_entities: Type.Optional(Type.String()),
        actions_limit: Type.Optional(Type.String({ default: '50' })),
        actions_format: Type.Optional(Type.String({ default: 'list' })),
        actions_since: Type.Optional(Type.String()),
        action_fields: Type.Optional(Type.String({ default: 'all' })),
        memberships: Type.Optional(Type.String({ default: 'none' })),
        organization: Type.Optional(Type.String()),
        organization_fields: Type.Optional(Type.String({ default: 'name and displayName' })),
        lists: Type.Optional(Type.String({ default: 'none' })),
        key: Type.String(),
        token: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:idOrg/boards/:filter',
    tbValidator('param', Type.Object({ idOrg: Type.String(), filter: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:idOrg/deltas',
    tbValidator('param', Type.Object({ idOrg: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        tags: Type.String(),
        ixLastUpdate: Type.String(),
        key: Type.String(),
        token: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:idOrg/desc',
    tbValidator('param', Type.Object({ idOrg: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', OrganizationsDescSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:idOrg/displayName',
    tbValidator('param', Type.Object({ idOrg: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', OrganizationsDisplayNameSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:idOrg/logo',
    tbValidator('param', Type.Object({ idOrg: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', OrganizationsLogoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:idOrg/logo',
    tbValidator('param', Type.Object({ idOrg: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:idOrg/members',
    tbValidator('param', Type.Object({ idOrg: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ default: 'all' })),
        fields: Type.Optional(Type.String({ default: 'fullName and username' })),
        activity: Type.Optional(Type.String()),
        key: Type.String(),
        token: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:idOrg/members',
    tbValidator('param', Type.Object({ idOrg: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', OrganizationsMembersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:idOrg/members/:filter',
    tbValidator('param', Type.Object({ idOrg: Type.String(), filter: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:idOrg/members/:idMember',
    tbValidator('param', Type.Object({ idOrg: Type.String(), idMember: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', OrganizationsMembersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:idOrg/members/:idMember',
    tbValidator('param', Type.Object({ idOrg: Type.String(), idMember: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:idOrg/members/:idMember/all',
    tbValidator('param', Type.Object({ idOrg: Type.String(), idMember: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:idOrg/members/:idMember/cards',
    tbValidator('param', Type.Object({ idOrg: Type.String(), idMember: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        actions: Type.Optional(Type.String()),
        attachments: Type.Optional(Type.String()),
        attachment_fields: Type.Optional(Type.String({ default: 'all' })),
        members: Type.Optional(Type.String()),
        member_fields: Type.Optional(
          Type.String({ default: 'avatarHash, fullName, initials and username' }),
        ),
        checkItemStates: Type.Optional(Type.String()),
        checklists: Type.Optional(Type.String({ default: 'none' })),
        board: Type.Optional(Type.String()),
        board_fields: Type.Optional(
          Type.String({ default: 'name, desc, closed, idOrganization, pinned, url and prefs' }),
        ),
        list: Type.Optional(Type.String()),
        list_fields: Type.Optional(Type.String({ default: 'all' })),
        filter: Type.Optional(Type.String({ default: 'visible' })),
        fields: Type.Optional(Type.String({ default: 'all' })),
        key: Type.String(),
        token: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:idOrg/members/:idMember/deactivated',
    tbValidator('param', Type.Object({ idOrg: Type.String(), idMember: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', OrganizationsMembersDeactivatedSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:idOrg/membersInvited',
    tbValidator('param', Type.Object({ idOrg: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.String({ default: 'all' })),
        key: Type.String(),
        token: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:idOrg/membersInvited/:field',
    tbValidator('param', Type.Object({ idOrg: Type.String(), field: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:idOrg/memberships',
    tbValidator('param', Type.Object({ idOrg: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ default: 'all' })),
        member: Type.Optional(Type.String()),
        member_fields: Type.Optional(Type.String({ default: 'fullName and username' })),
        key: Type.String(),
        token: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:idOrg/memberships/:idMembership',
    tbValidator('param', Type.Object({ idOrg: Type.String(), idMembership: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        member: Type.Optional(Type.String()),
        member_fields: Type.Optional(Type.String({ default: 'fullName and username' })),
        key: Type.String(),
        token: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:idOrg/memberships/:idMembership',
    tbValidator('param', Type.Object({ idOrg: Type.String(), idMembership: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', OrganizationsMembershipsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:idOrg/name',
    tbValidator('param', Type.Object({ idOrg: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', OrganizationsNameSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:idOrg/prefs/associatedDomain',
    tbValidator('param', Type.Object({ idOrg: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', PrefsAssociatedDomainSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:idOrg/prefs/associatedDomain',
    tbValidator('param', Type.Object({ idOrg: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:idOrg/prefs/boardVisibilityRestrict/org',
    tbValidator('param', Type.Object({ idOrg: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', PrefsBoardVisibilityRestrictSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:idOrg/prefs/boardVisibilityRestrict/private',
    tbValidator('param', Type.Object({ idOrg: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', PrefsBoardVisibilityRestrictSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:idOrg/prefs/boardVisibilityRestrict/public',
    tbValidator('param', Type.Object({ idOrg: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', PrefsBoardVisibilityRestrictSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:idOrg/prefs/externalMembersDisabled',
    tbValidator('param', Type.Object({ idOrg: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', PrefsExternalMembersDisabledSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:idOrg/prefs/googleAppsVersion',
    tbValidator('param', Type.Object({ idOrg: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', PrefsGoogleAppsVersionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:idOrg/prefs/orgInviteRestrict',
    tbValidator('param', Type.Object({ idOrg: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', PrefsOrgInviteRestrictSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:idOrg/prefs/orgInviteRestrict',
    tbValidator('param', Type.Object({ idOrg: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ value: Type.String(), key: Type.String(), token: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:idOrg/prefs/permissionLevel',
    tbValidator('param', Type.Object({ idOrg: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', PrefsPermissionLevelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:idOrg/website',
    tbValidator('param', Type.Object({ idOrg: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', OrganizationsWebsiteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:idOrg/:field',
    tbValidator('param', Type.Object({ idOrg: Type.String(), field: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
