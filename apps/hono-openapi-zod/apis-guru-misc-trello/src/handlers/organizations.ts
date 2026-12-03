import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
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
    describeRoute({
      operationId: 'addOrganizations',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'addOrganizations()',
      tags: ['organization'],
    }),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idOrg: z.string() })),
    validator(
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
    describeRoute({
      operationId: 'updateOrganizationsByIdOrg',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateOrganizationsByIdOrg()',
      tags: ['organization'],
    }),
    validator('param', z.object({ idOrg: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idOrg: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idOrg: z.string() })),
    validator(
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
    describeRoute({
      operationId: 'getOrganizationsBoardsByIdOrg',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getOrganizationsBoardsByIdOrg()',
      tags: ['organization'],
    }),
    validator('param', z.object({ idOrg: z.string() })),
    validator(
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
    describeRoute({
      operationId: 'getOrganizationsBoardsByIdOrgByFilter',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      summary: 'getOrganizationsBoardsByIdOrgByFilter()',
      tags: ['organization'],
    }),
    validator('param', z.object({ idOrg: z.string(), filter: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idOrg: z.string() })),
    validator(
      'query',
      z.object({ tags: z.string(), ixLastUpdate: z.string(), key: z.string(), token: z.string() }),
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
    validator('param', z.object({ idOrg: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idOrg: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idOrg: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idOrg: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idOrg: z.string() })),
    validator(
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
    describeRoute({
      operationId: 'updateOrganizationsMembersByIdOrg',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateOrganizationsMembersByIdOrg()',
      tags: ['organization'],
    }),
    validator('param', z.object({ idOrg: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idOrg: z.string(), filter: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idOrg: z.string(), idMember: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idOrg: z.string(), idMember: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idOrg: z.string(), idMember: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idOrg: z.string(), idMember: z.string() })),
    validator(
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
    describeRoute({
      operationId: 'updateOrganizationsMembersDeactivatedByIdOrgByIdMember',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateOrganizationsMembersDeactivatedByIdOrgByIdMember()',
      tags: ['organization'],
    }),
    validator('param', z.object({ idOrg: z.string(), idMember: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idOrg: z.string() })),
    validator(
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
    describeRoute({
      operationId: 'getOrganizationsMembersInvitedByIdOrgByField',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getOrganizationsMembersInvitedByIdOrgByField()',
      tags: ['organization'],
    }),
    validator('param', z.object({ idOrg: z.string(), field: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idOrg: z.string() })),
    validator(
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
    describeRoute({
      operationId: 'getOrganizationsMembershipsByIdOrgByIdMembership',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getOrganizationsMembershipsByIdOrgByIdMembership()',
      tags: ['organization'],
    }),
    validator('param', z.object({ idOrg: z.string(), idMembership: z.string() })),
    validator(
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
    describeRoute({
      operationId: 'updateOrganizationsMembershipsByIdOrgByIdMembership',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateOrganizationsMembershipsByIdOrgByIdMembership()',
      tags: ['organization'],
    }),
    validator('param', z.object({ idOrg: z.string(), idMembership: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idOrg: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idOrg: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idOrg: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idOrg: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idOrg: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idOrg: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idOrg: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idOrg: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idOrg: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idOrg: z.string() })),
    validator('query', z.object({ value: z.string(), key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idOrg: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idOrg: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idOrg: z.string(), field: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
