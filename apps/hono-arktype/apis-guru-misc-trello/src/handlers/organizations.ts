import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', OrganizationsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:idOrg',
    sValidator('param', type({ idOrg: 'string' })),
    sValidator(
      'query',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:idOrg',
    sValidator('param', type({ idOrg: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', OrganizationsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:idOrg',
    sValidator('param', type({ idOrg: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:idOrg/actions',
    sValidator('param', type({ idOrg: 'string' })),
    sValidator(
      'query',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:idOrg/boards',
    sValidator('param', type({ idOrg: 'string' })),
    sValidator(
      'query',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:idOrg/boards/:filter',
    sValidator('param', type({ idOrg: 'string', filter: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:idOrg/deltas',
    sValidator('param', type({ idOrg: 'string' })),
    sValidator(
      'query',
      type({ tags: 'string', ixLastUpdate: 'string', key: 'string', token: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:idOrg/desc',
    sValidator('param', type({ idOrg: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', OrganizationsDescSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:idOrg/displayName',
    sValidator('param', type({ idOrg: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', OrganizationsDisplayNameSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:idOrg/logo',
    sValidator('param', type({ idOrg: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', OrganizationsLogoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:idOrg/logo',
    sValidator('param', type({ idOrg: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:idOrg/members',
    sValidator('param', type({ idOrg: 'string' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'fields?': 'string',
        'activity?': 'string',
        key: 'string',
        token: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:idOrg/members',
    sValidator('param', type({ idOrg: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', OrganizationsMembersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:idOrg/members/:filter',
    sValidator('param', type({ idOrg: 'string', filter: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:idOrg/members/:idMember',
    sValidator('param', type({ idOrg: 'string', idMember: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', OrganizationsMembersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:idOrg/members/:idMember',
    sValidator('param', type({ idOrg: 'string', idMember: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:idOrg/members/:idMember/all',
    sValidator('param', type({ idOrg: 'string', idMember: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:idOrg/members/:idMember/cards',
    sValidator('param', type({ idOrg: 'string', idMember: 'string' })),
    sValidator(
      'query',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:idOrg/members/:idMember/deactivated',
    sValidator('param', type({ idOrg: 'string', idMember: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', OrganizationsMembersDeactivatedSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:idOrg/membersInvited',
    sValidator('param', type({ idOrg: 'string' })),
    sValidator('query', type({ 'fields?': 'string', key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:idOrg/membersInvited/:field',
    sValidator('param', type({ idOrg: 'string', field: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:idOrg/memberships',
    sValidator('param', type({ idOrg: 'string' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'member?': 'string',
        'member_fields?': 'string',
        key: 'string',
        token: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:idOrg/memberships/:idMembership',
    sValidator('param', type({ idOrg: 'string', idMembership: 'string' })),
    sValidator(
      'query',
      type({ 'member?': 'string', 'member_fields?': 'string', key: 'string', token: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:idOrg/memberships/:idMembership',
    sValidator('param', type({ idOrg: 'string', idMembership: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', OrganizationsMembershipsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:idOrg/name',
    sValidator('param', type({ idOrg: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', OrganizationsNameSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:idOrg/prefs/associatedDomain',
    sValidator('param', type({ idOrg: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', PrefsAssociatedDomainSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:idOrg/prefs/associatedDomain',
    sValidator('param', type({ idOrg: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:idOrg/prefs/boardVisibilityRestrict/org',
    sValidator('param', type({ idOrg: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', PrefsBoardVisibilityRestrictSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:idOrg/prefs/boardVisibilityRestrict/private',
    sValidator('param', type({ idOrg: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', PrefsBoardVisibilityRestrictSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:idOrg/prefs/boardVisibilityRestrict/public',
    sValidator('param', type({ idOrg: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', PrefsBoardVisibilityRestrictSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:idOrg/prefs/externalMembersDisabled',
    sValidator('param', type({ idOrg: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', PrefsExternalMembersDisabledSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:idOrg/prefs/googleAppsVersion',
    sValidator('param', type({ idOrg: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', PrefsGoogleAppsVersionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:idOrg/prefs/orgInviteRestrict',
    sValidator('param', type({ idOrg: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', PrefsOrgInviteRestrictSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:idOrg/prefs/orgInviteRestrict',
    sValidator('param', type({ idOrg: 'string' })),
    sValidator('query', type({ value: 'string', key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:idOrg/prefs/permissionLevel',
    sValidator('param', type({ idOrg: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', PrefsPermissionLevelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:idOrg/website',
    sValidator('param', type({ idOrg: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', OrganizationsWebsiteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:idOrg/:field',
    sValidator('param', type({ idOrg: 'string', field: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
