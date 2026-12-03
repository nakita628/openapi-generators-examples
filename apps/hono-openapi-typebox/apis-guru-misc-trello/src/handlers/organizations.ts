import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(OrganizationsSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idOrg: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          actions: Type.Optional(Type.String()),
          actions_entities: Type.Optional(Type.String()),
          actions_display: Type.Optional(Type.String()),
          actions_limit: Type.Optional(Type.String({ default: '50' })),
          action_fields: Type.Optional(Type.String({ default: 'all' })),
          memberships: Type.Optional(Type.String({ default: 'none' })),
          memberships_member: Type.Optional(Type.String()),
          memberships_member_fields: Type.Optional(
            Type.String({ default: 'fullName and username' }),
          ),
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
    validator('param', toStandardSchemaV1(Type.Object({ idOrg: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(OrganizationsSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idOrg: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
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
    validator('param', toStandardSchemaV1(Type.Object({ idOrg: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    validator('param', toStandardSchemaV1(Type.Object({ idOrg: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
      toStandardSchemaV1(Type.Object({ idOrg: Type.String(), filter: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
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
    validator('param', toStandardSchemaV1(Type.Object({ idOrg: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          tags: Type.String(),
          ixLastUpdate: Type.String(),
          key: Type.String(),
          token: Type.String(),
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
    validator('param', toStandardSchemaV1(Type.Object({ idOrg: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(OrganizationsDescSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idOrg: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(OrganizationsDisplayNameSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idOrg: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(OrganizationsLogoSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idOrg: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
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
    validator('param', toStandardSchemaV1(Type.Object({ idOrg: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          filter: Type.Optional(Type.String({ default: 'all' })),
          fields: Type.Optional(Type.String({ default: 'fullName and username' })),
          activity: Type.Optional(Type.String()),
          key: Type.String(),
          token: Type.String(),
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
    validator('param', toStandardSchemaV1(Type.Object({ idOrg: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(OrganizationsMembersSchema)),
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
      toStandardSchemaV1(Type.Object({ idOrg: Type.String(), filter: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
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
      toStandardSchemaV1(Type.Object({ idOrg: Type.String(), idMember: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(OrganizationsMembersSchema)),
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
      toStandardSchemaV1(Type.Object({ idOrg: Type.String(), idMember: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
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
      toStandardSchemaV1(Type.Object({ idOrg: Type.String(), idMember: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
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
      toStandardSchemaV1(Type.Object({ idOrg: Type.String(), idMember: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
      toStandardSchemaV1(Type.Object({ idOrg: Type.String(), idMember: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(OrganizationsMembersDeactivatedSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idOrg: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(Type.String({ default: 'all' })),
          key: Type.String(),
          token: Type.String(),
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
      toStandardSchemaV1(Type.Object({ idOrg: Type.String(), field: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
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
    validator('param', toStandardSchemaV1(Type.Object({ idOrg: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          filter: Type.Optional(Type.String({ default: 'all' })),
          member: Type.Optional(Type.String()),
          member_fields: Type.Optional(Type.String({ default: 'fullName and username' })),
          key: Type.String(),
          token: Type.String(),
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
      toStandardSchemaV1(Type.Object({ idOrg: Type.String(), idMembership: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          member: Type.Optional(Type.String()),
          member_fields: Type.Optional(Type.String({ default: 'fullName and username' })),
          key: Type.String(),
          token: Type.String(),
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
      toStandardSchemaV1(Type.Object({ idOrg: Type.String(), idMembership: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(OrganizationsMembershipsSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idOrg: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(OrganizationsNameSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idOrg: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(PrefsAssociatedDomainSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idOrg: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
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
    validator('param', toStandardSchemaV1(Type.Object({ idOrg: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(PrefsBoardVisibilityRestrictSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idOrg: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(PrefsBoardVisibilityRestrictSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idOrg: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(PrefsBoardVisibilityRestrictSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idOrg: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(PrefsExternalMembersDisabledSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idOrg: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(PrefsGoogleAppsVersionSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idOrg: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(PrefsOrgInviteRestrictSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idOrg: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ value: Type.String(), key: Type.String(), token: Type.String() }),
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
    validator('param', toStandardSchemaV1(Type.Object({ idOrg: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(PrefsPermissionLevelSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idOrg: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(OrganizationsWebsiteSchema)),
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
      toStandardSchemaV1(Type.Object({ idOrg: Type.String(), field: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
