import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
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
    describeRoute({
      operationId: 'addOrganizations',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'addOrganizations()',
      tags: ['organization'],
    }),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', OrganizationsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:idOrg',
    describeRoute({
      operationId: 'getOrganizationsByIdOrg',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getOrganizationsByIdOrg()',
      tags: ['organization'],
    }),
    validator('param', type({ idOrg: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'updateOrganizationsByIdOrg',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateOrganizationsByIdOrg()',
      tags: ['organization'],
    }),
    validator('param', type({ idOrg: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', OrganizationsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:idOrg',
    describeRoute({
      operationId: 'deleteOrganizationsByIdOrg',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'deleteOrganizationsByIdOrg()',
      tags: ['organization'],
    }),
    validator('param', type({ idOrg: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:idOrg/actions',
    describeRoute({
      operationId: 'getOrganizationsActionsByIdOrg',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getOrganizationsActionsByIdOrg()',
      tags: ['organization'],
    }),
    validator('param', type({ idOrg: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'getOrganizationsBoardsByIdOrg',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getOrganizationsBoardsByIdOrg()',
      tags: ['organization'],
    }),
    validator('param', type({ idOrg: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'getOrganizationsBoardsByIdOrgByFilter',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      summary: 'getOrganizationsBoardsByIdOrgByFilter()',
      tags: ['organization'],
    }),
    validator('param', type({ idOrg: 'string', filter: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:idOrg/deltas',
    describeRoute({
      operationId: 'getOrganizationsDeltasByIdOrg',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getOrganizationsDeltasByIdOrg()',
      tags: ['organization'],
    }),
    validator('param', type({ idOrg: 'string' })),
    validator(
      'query',
      type({ tags: 'string', ixLastUpdate: 'string', key: 'string', token: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:idOrg/desc',
    describeRoute({
      operationId: 'updateOrganizationsDescByIdOrg',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateOrganizationsDescByIdOrg()',
      tags: ['organization'],
    }),
    validator('param', type({ idOrg: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', OrganizationsDescSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:idOrg/displayName',
    describeRoute({
      operationId: 'updateOrganizationsDisplayNameByIdOrg',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateOrganizationsDisplayNameByIdOrg()',
      tags: ['organization'],
    }),
    validator('param', type({ idOrg: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', OrganizationsDisplayNameSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:idOrg/logo',
    describeRoute({
      operationId: 'addOrganizationsLogoByIdOrg',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'addOrganizationsLogoByIdOrg()',
      tags: ['organization'],
    }),
    validator('param', type({ idOrg: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', OrganizationsLogoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:idOrg/logo',
    describeRoute({
      operationId: 'deleteOrganizationsLogoByIdOrg',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'deleteOrganizationsLogoByIdOrg()',
      tags: ['organization'],
    }),
    validator('param', type({ idOrg: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:idOrg/members',
    describeRoute({
      operationId: 'getOrganizationsMembersByIdOrg',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getOrganizationsMembersByIdOrg()',
      tags: ['organization'],
    }),
    validator('param', type({ idOrg: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'updateOrganizationsMembersByIdOrg',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateOrganizationsMembersByIdOrg()',
      tags: ['organization'],
    }),
    validator('param', type({ idOrg: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', OrganizationsMembersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:idOrg/members/:filter',
    describeRoute({
      operationId: 'getOrganizationsMembersByIdOrgByFilter',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      summary: 'getOrganizationsMembersByIdOrgByFilter()',
      tags: ['organization'],
    }),
    validator('param', type({ idOrg: 'string', filter: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:idOrg/members/:idMember',
    describeRoute({
      operationId: 'updateOrganizationsMembersByIdOrgByIdMember',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateOrganizationsMembersByIdOrgByIdMember()',
      tags: ['organization'],
    }),
    validator('param', type({ idOrg: 'string', idMember: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', OrganizationsMembersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:idOrg/members/:idMember',
    describeRoute({
      operationId: 'deleteOrganizationsMembersByIdOrgByIdMember',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'deleteOrganizationsMembersByIdOrgByIdMember()',
      tags: ['organization'],
    }),
    validator('param', type({ idOrg: 'string', idMember: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:idOrg/members/:idMember/all',
    describeRoute({
      operationId: 'deleteOrganizationsMembersAllByIdOrgByIdMember',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'deleteOrganizationsMembersAllByIdOrgByIdMember()',
      tags: ['organization'],
    }),
    validator('param', type({ idOrg: 'string', idMember: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:idOrg/members/:idMember/cards',
    describeRoute({
      operationId: 'getOrganizationsMembersCardsByIdOrgByIdMember',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getOrganizationsMembersCardsByIdOrgByIdMember()',
      tags: ['organization'],
    }),
    validator('param', type({ idOrg: 'string', idMember: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'updateOrganizationsMembersDeactivatedByIdOrgByIdMember',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateOrganizationsMembersDeactivatedByIdOrgByIdMember()',
      tags: ['organization'],
    }),
    validator('param', type({ idOrg: 'string', idMember: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', OrganizationsMembersDeactivatedSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:idOrg/membersInvited',
    describeRoute({
      operationId: 'getOrganizationsMembersInvitedByIdOrg',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getOrganizationsMembersInvitedByIdOrg()',
      tags: ['organization'],
    }),
    validator('param', type({ idOrg: 'string' })),
    validator('query', type({ 'fields?': 'string', key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:idOrg/membersInvited/:field',
    describeRoute({
      operationId: 'getOrganizationsMembersInvitedByIdOrgByField',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getOrganizationsMembersInvitedByIdOrgByField()',
      tags: ['organization'],
    }),
    validator('param', type({ idOrg: 'string', field: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:idOrg/memberships',
    describeRoute({
      operationId: 'getOrganizationsMembershipsByIdOrg',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getOrganizationsMembershipsByIdOrg()',
      tags: ['organization'],
    }),
    validator('param', type({ idOrg: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'getOrganizationsMembershipsByIdOrgByIdMembership',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getOrganizationsMembershipsByIdOrgByIdMembership()',
      tags: ['organization'],
    }),
    validator('param', type({ idOrg: 'string', idMembership: 'string' })),
    validator(
      'query',
      type({ 'member?': 'string', 'member_fields?': 'string', key: 'string', token: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:idOrg/memberships/:idMembership',
    describeRoute({
      operationId: 'updateOrganizationsMembershipsByIdOrgByIdMembership',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateOrganizationsMembershipsByIdOrgByIdMembership()',
      tags: ['organization'],
    }),
    validator('param', type({ idOrg: 'string', idMembership: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', OrganizationsMembershipsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:idOrg/name',
    describeRoute({
      operationId: 'updateOrganizationsNameByIdOrg',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateOrganizationsNameByIdOrg()',
      tags: ['organization'],
    }),
    validator('param', type({ idOrg: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', OrganizationsNameSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:idOrg/prefs/associatedDomain',
    describeRoute({
      operationId: 'updateOrganizationsPrefsAssociatedDomainByIdOrg',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateOrganizationsPrefsAssociatedDomainByIdOrg()',
      tags: ['organization'],
    }),
    validator('param', type({ idOrg: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', PrefsAssociatedDomainSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:idOrg/prefs/associatedDomain',
    describeRoute({
      operationId: 'deleteOrganizationsPrefsAssociatedDomainByIdOrg',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'deleteOrganizationsPrefsAssociatedDomainByIdOrg()',
      tags: ['organization'],
    }),
    validator('param', type({ idOrg: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:idOrg/prefs/boardVisibilityRestrict/org',
    describeRoute({
      operationId: 'updateOrganizationsPrefsBoardVisibilityRestrictOrgByIdOrg',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateOrganizationsPrefsBoardVisibilityRestrictOrgByIdOrg()',
      tags: ['organization'],
    }),
    validator('param', type({ idOrg: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', PrefsBoardVisibilityRestrictSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:idOrg/prefs/boardVisibilityRestrict/private',
    describeRoute({
      operationId: 'updateOrganizationsPrefsBoardVisibilityRestrictPrivateByIdOrg',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateOrganizationsPrefsBoardVisibilityRestrictPrivateByIdOrg()',
      tags: ['organization'],
    }),
    validator('param', type({ idOrg: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', PrefsBoardVisibilityRestrictSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:idOrg/prefs/boardVisibilityRestrict/public',
    describeRoute({
      operationId: 'updateOrganizationsPrefsBoardVisibilityRestrictPublicByIdOrg',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateOrganizationsPrefsBoardVisibilityRestrictPublicByIdOrg()',
      tags: ['organization'],
    }),
    validator('param', type({ idOrg: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', PrefsBoardVisibilityRestrictSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:idOrg/prefs/externalMembersDisabled',
    describeRoute({
      operationId: 'updateOrganizationsPrefsExternalMembersDisabledByIdOrg',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateOrganizationsPrefsExternalMembersDisabledByIdOrg()',
      tags: ['organization'],
    }),
    validator('param', type({ idOrg: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', PrefsExternalMembersDisabledSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:idOrg/prefs/googleAppsVersion',
    describeRoute({
      operationId: 'updateOrganizationsPrefsGoogleAppsVersionByIdOrg',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateOrganizationsPrefsGoogleAppsVersionByIdOrg()',
      tags: ['organization'],
    }),
    validator('param', type({ idOrg: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', PrefsGoogleAppsVersionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:idOrg/prefs/orgInviteRestrict',
    describeRoute({
      operationId: 'updateOrganizationsPrefsOrgInviteRestrictByIdOrg',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateOrganizationsPrefsOrgInviteRestrictByIdOrg()',
      tags: ['organization'],
    }),
    validator('param', type({ idOrg: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', PrefsOrgInviteRestrictSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:idOrg/prefs/orgInviteRestrict',
    describeRoute({
      operationId: 'deleteOrganizationsPrefsOrgInviteRestrictByIdOrg',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'deleteOrganizationsPrefsOrgInviteRestrictByIdOrg()',
      tags: ['organization'],
    }),
    validator('param', type({ idOrg: 'string' })),
    validator('query', type({ value: 'string', key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:idOrg/prefs/permissionLevel',
    describeRoute({
      operationId: 'updateOrganizationsPrefsPermissionLevelByIdOrg',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateOrganizationsPrefsPermissionLevelByIdOrg()',
      tags: ['organization'],
    }),
    validator('param', type({ idOrg: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', PrefsPermissionLevelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:idOrg/website',
    describeRoute({
      operationId: 'updateOrganizationsWebsiteByIdOrg',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateOrganizationsWebsiteByIdOrg()',
      tags: ['organization'],
    }),
    validator('param', type({ idOrg: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', OrganizationsWebsiteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:idOrg/:field',
    describeRoute({
      operationId: 'getOrganizationsByIdOrgByField',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      summary: 'getOrganizationsByIdOrgByField()',
      tags: ['organization'],
    }),
    validator('param', type({ idOrg: 'string', field: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
