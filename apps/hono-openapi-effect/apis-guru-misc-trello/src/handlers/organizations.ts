import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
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
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(OrganizationsSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idOrg: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          actions: Schema.optionalKey(Schema.String),
          actions_entities: Schema.optionalKey(Schema.String),
          actions_display: Schema.optionalKey(Schema.String),
          actions_limit: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('50'))),
          action_fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          memberships: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
          memberships_member: Schema.optionalKey(Schema.String),
          memberships_member_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('fullName and username')),
          ),
          members: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
          member_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('avatarHash, fullName, initials, username and confirmed'),
            ),
          ),
          member_activity: Schema.optionalKey(Schema.String),
          membersInvited: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('none')),
          ),
          membersInvited_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('avatarHash, initials, fullName and username'),
            ),
          ),
          boards: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
          board_fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          board_actions: Schema.optionalKey(Schema.String),
          board_actions_entities: Schema.optionalKey(Schema.String),
          board_actions_display: Schema.optionalKey(Schema.String),
          board_actions_format: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('list')),
          ),
          board_actions_since: Schema.optionalKey(Schema.String),
          board_actions_limit: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('50')),
          ),
          board_action_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('all')),
          ),
          board_lists: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
          paid_account: Schema.optionalKey(Schema.String),
          fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                'name, displayName, desc, descData, url, website, logoHash, products and powerUps',
              ),
            ),
          ),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idOrg: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(OrganizationsSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idOrg: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idOrg: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entities: Schema.optionalKey(Schema.String),
          display: Schema.optionalKey(Schema.String),
          filter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          limit: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('50'))),
          format: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('list'))),
          since: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          page: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))),
          idModels: Schema.optionalKey(Schema.String),
          member: Schema.optionalKey(Schema.String),
          member_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('avatarHash, fullName, initials and username'),
            ),
          ),
          memberCreator: Schema.optionalKey(Schema.String),
          memberCreator_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('avatarHash, fullName, initials and username'),
            ),
          ),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idOrg: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          actions: Schema.optionalKey(Schema.String),
          actions_entities: Schema.optionalKey(Schema.String),
          actions_limit: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('50'))),
          actions_format: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('list')),
          ),
          actions_since: Schema.optionalKey(Schema.String),
          action_fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          memberships: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
          organization: Schema.optionalKey(Schema.String),
          organization_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('name and displayName')),
          ),
          lists: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ idOrg: Schema.String, filter: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idOrg: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tags: Schema.String,
          ixLastUpdate: Schema.String,
          key: Schema.String,
          token: Schema.String,
        }),
      ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idOrg: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(OrganizationsDescSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idOrg: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(OrganizationsDisplayNameSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idOrg: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(OrganizationsLogoSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idOrg: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idOrg: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('fullName and username')),
          ),
          activity: Schema.optionalKey(Schema.String),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idOrg: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(OrganizationsMembersSchema)),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ idOrg: Schema.String, filter: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ idOrg: Schema.String, idMember: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(OrganizationsMembersSchema)),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ idOrg: Schema.String, idMember: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ idOrg: Schema.String, idMember: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ idOrg: Schema.String, idMember: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          actions: Schema.optionalKey(Schema.String),
          attachments: Schema.optionalKey(Schema.String),
          attachment_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('all')),
          ),
          members: Schema.optionalKey(Schema.String),
          member_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('avatarHash, fullName, initials and username'),
            ),
          ),
          checkItemStates: Schema.optionalKey(Schema.String),
          checklists: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
          board: Schema.optionalKey(Schema.String),
          board_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('name, desc, closed, idOrganization, pinned, url and prefs'),
            ),
          ),
          list: Schema.optionalKey(Schema.String),
          list_fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          filter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('visible'))),
          fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ idOrg: Schema.String, idMember: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(OrganizationsMembersDeactivatedSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idOrg: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ idOrg: Schema.String, field: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idOrg: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          member: Schema.optionalKey(Schema.String),
          member_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('fullName and username')),
          ),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ idOrg: Schema.String, idMembership: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          member: Schema.optionalKey(Schema.String),
          member_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('fullName and username')),
          ),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ idOrg: Schema.String, idMembership: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(OrganizationsMembershipsSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idOrg: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(OrganizationsNameSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idOrg: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(PrefsAssociatedDomainSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idOrg: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idOrg: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(PrefsBoardVisibilityRestrictSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idOrg: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(PrefsBoardVisibilityRestrictSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idOrg: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(PrefsBoardVisibilityRestrictSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idOrg: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(PrefsExternalMembersDisabledSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idOrg: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(PrefsGoogleAppsVersionSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idOrg: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(PrefsOrgInviteRestrictSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idOrg: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ value: Schema.String, key: Schema.String, token: Schema.String }),
      ),
    ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idOrg: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(PrefsPermissionLevelSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idOrg: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(OrganizationsWebsiteSchema)),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ idOrg: Schema.String, field: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
