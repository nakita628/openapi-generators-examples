import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idOrg: v.string() })),
    validator(
      'query',
      v.object({
        actions: v.optional(v.string()),
        actions_entities: v.optional(v.string()),
        actions_display: v.optional(v.string()),
        actions_limit: v.optional(v.string(), '50'),
        action_fields: v.optional(v.string(), 'all'),
        memberships: v.optional(v.string(), 'none'),
        memberships_member: v.optional(v.string()),
        memberships_member_fields: v.optional(v.string(), 'fullName and username'),
        members: v.optional(v.string(), 'none'),
        member_fields: v.optional(
          v.string(),
          'avatarHash, fullName, initials, username and confirmed',
        ),
        member_activity: v.optional(v.string()),
        membersInvited: v.optional(v.string(), 'none'),
        membersInvited_fields: v.optional(
          v.string(),
          'avatarHash, initials, fullName and username',
        ),
        boards: v.optional(v.string(), 'none'),
        board_fields: v.optional(v.string(), 'all'),
        board_actions: v.optional(v.string()),
        board_actions_entities: v.optional(v.string()),
        board_actions_display: v.optional(v.string()),
        board_actions_format: v.optional(v.string(), 'list'),
        board_actions_since: v.optional(v.string()),
        board_actions_limit: v.optional(v.string(), '50'),
        board_action_fields: v.optional(v.string(), 'all'),
        board_lists: v.optional(v.string(), 'none'),
        paid_account: v.optional(v.string()),
        fields: v.optional(
          v.string(),
          'name, displayName, desc, descData, url, website, logoHash, products and powerUps',
        ),
        key: v.string(),
        token: v.string(),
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
    validator('param', v.object({ idOrg: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idOrg: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idOrg: v.string() })),
    validator(
      'query',
      v.object({
        entities: v.optional(v.string()),
        display: v.optional(v.string()),
        filter: v.optional(v.string(), 'all'),
        fields: v.optional(v.string(), 'all'),
        limit: v.optional(v.string(), '50'),
        format: v.optional(v.string(), 'list'),
        since: v.optional(v.string()),
        before: v.optional(v.string()),
        page: v.optional(v.string(), '0'),
        idModels: v.optional(v.string()),
        member: v.optional(v.string()),
        member_fields: v.optional(v.string(), 'avatarHash, fullName, initials and username'),
        memberCreator: v.optional(v.string()),
        memberCreator_fields: v.optional(v.string(), 'avatarHash, fullName, initials and username'),
        key: v.string(),
        token: v.string(),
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
    validator('param', v.object({ idOrg: v.string() })),
    validator(
      'query',
      v.object({
        filter: v.optional(v.string(), 'all'),
        fields: v.optional(v.string(), 'all'),
        actions: v.optional(v.string()),
        actions_entities: v.optional(v.string()),
        actions_limit: v.optional(v.string(), '50'),
        actions_format: v.optional(v.string(), 'list'),
        actions_since: v.optional(v.string()),
        action_fields: v.optional(v.string(), 'all'),
        memberships: v.optional(v.string(), 'none'),
        organization: v.optional(v.string()),
        organization_fields: v.optional(v.string(), 'name and displayName'),
        lists: v.optional(v.string(), 'none'),
        key: v.string(),
        token: v.string(),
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
    validator('param', v.object({ idOrg: v.string(), filter: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idOrg: v.string() })),
    validator(
      'query',
      v.object({ tags: v.string(), ixLastUpdate: v.string(), key: v.string(), token: v.string() }),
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
    validator('param', v.object({ idOrg: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idOrg: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idOrg: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idOrg: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idOrg: v.string() })),
    validator(
      'query',
      v.object({
        filter: v.optional(v.string(), 'all'),
        fields: v.optional(v.string(), 'fullName and username'),
        activity: v.optional(v.string()),
        key: v.string(),
        token: v.string(),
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
    validator('param', v.object({ idOrg: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idOrg: v.string(), filter: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idOrg: v.string(), idMember: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idOrg: v.string(), idMember: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idOrg: v.string(), idMember: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idOrg: v.string(), idMember: v.string() })),
    validator(
      'query',
      v.object({
        actions: v.optional(v.string()),
        attachments: v.optional(v.string()),
        attachment_fields: v.optional(v.string(), 'all'),
        members: v.optional(v.string()),
        member_fields: v.optional(v.string(), 'avatarHash, fullName, initials and username'),
        checkItemStates: v.optional(v.string()),
        checklists: v.optional(v.string(), 'none'),
        board: v.optional(v.string()),
        board_fields: v.optional(
          v.string(),
          'name, desc, closed, idOrganization, pinned, url and prefs',
        ),
        list: v.optional(v.string()),
        list_fields: v.optional(v.string(), 'all'),
        filter: v.optional(v.string(), 'visible'),
        fields: v.optional(v.string(), 'all'),
        key: v.string(),
        token: v.string(),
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
    validator('param', v.object({ idOrg: v.string(), idMember: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idOrg: v.string() })),
    validator(
      'query',
      v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
    ),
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
    validator('param', v.object({ idOrg: v.string(), field: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idOrg: v.string() })),
    validator(
      'query',
      v.object({
        filter: v.optional(v.string(), 'all'),
        member: v.optional(v.string()),
        member_fields: v.optional(v.string(), 'fullName and username'),
        key: v.string(),
        token: v.string(),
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
    validator('param', v.object({ idOrg: v.string(), idMembership: v.string() })),
    validator(
      'query',
      v.object({
        member: v.optional(v.string()),
        member_fields: v.optional(v.string(), 'fullName and username'),
        key: v.string(),
        token: v.string(),
      }),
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
    validator('param', v.object({ idOrg: v.string(), idMembership: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idOrg: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idOrg: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idOrg: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idOrg: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idOrg: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idOrg: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idOrg: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idOrg: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idOrg: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idOrg: v.string() })),
    validator('query', v.object({ value: v.string(), key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idOrg: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idOrg: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idOrg: v.string(), field: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
