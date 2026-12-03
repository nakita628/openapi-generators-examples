import { t, type UnwrapSchema } from 'elysia'
import {
  ActionSchema,
  BoardSchema,
  ExportSchema,
  MemberSchema,
  MembershipsSchema,
  OrganizationSchema,
  PluginDataSchema,
  TagSchema,
} from '../../components/schemas'

export const OrganizationsModel = {
  postOrganizationsQuery: t.Object({
    displayName: t.String(),
    desc: t.Optional(t.String()),
    name: t.Optional(t.String({ minLength: 3 })),
    website: t.Optional(t.String({ format: 'url' })),
  }),
  postOrganizationsResponse200: OrganizationSchema,
  getOrganizationsIdParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  putOrganizationsIdParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  putOrganizationsIdQuery: t.Object({
    name: t.Optional(t.String()),
    displayName: t.Optional(t.String()),
    desc: t.Optional(t.String()),
    website: t.Optional(t.String()),
    'prefs/associatedDomain': t.Optional(t.String()),
    'prefs/externalMembersDisabled': t.Optional(t.Boolean()),
    'prefs/googleAppsVersion': t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    'prefs/boardVisibilityRestrict/org': t.Optional(t.String()),
    'prefs/boardVisibilityRestrict/private': t.Optional(t.String()),
    'prefs/boardVisibilityRestrict/public': t.Optional(t.String()),
    'prefs/orgInviteRestrict': t.Optional(t.String()),
    'prefs/permissionLevel': t.Optional(t.String()),
  }),
  deleteOrganizationsIdParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getOrganizationsIdFieldParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    field: t.UnionEnum(['id', 'name'], { default: undefined }),
  }),
  getOrganizationsIdActionsParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getOrganizationsIdActionsResponse200: t.Array(ActionSchema),
  getOrganizationsIdBoardsParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getOrganizationsIdBoardsQuery: t.Object({
    filter: t.Optional(
      t.UnionEnum(['all', 'open', 'closed', 'members', 'organization', 'public'], {
        default: 'all',
      }),
    ),
    fields: t.Optional(
      t.UnionEnum(
        [
          'id',
          'name',
          'desc',
          'descData',
          'closed',
          'idMemberCreator',
          'idOrganization',
          'pinned',
          'url',
          'shortUrl',
          'prefs',
          'labelNames',
          'starred',
          'limits',
          'memberships',
          'enterpriseOwned',
        ],
        { default: 'all' },
      ),
    ),
  }),
  getOrganizationsIdBoardsResponse200: t.Array(BoardSchema),
  getOrganizationsIdExportsParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getOrganizationsIdExportsResponse200: t.Array(ExportSchema),
  postOrganizationsIdExportsParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  postOrganizationsIdExportsQuery: t.Object({
    attachments: t.Optional(t.Boolean({ default: true })),
  }),
  getOrganizationsIdMembersParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getOrganizationsIdMembersResponse200: t.Array(MemberSchema),
  putOrganizationsIdMembersParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  putOrganizationsIdMembersQuery: t.Object({
    email: t.String({ format: 'email' }),
    fullName: t.String({ minLength: 1 }),
    type: t.Optional(t.UnionEnum(['admin', 'normal'], { default: 'normal' })),
  }),
  getOrganizationsIdMembershipsParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getOrganizationsIdMembershipsQuery: t.Object({
    filter: t.Optional(
      t.UnionEnum(['all', 'active', 'admin', 'deactivated', 'me', 'normal'], { default: 'all' }),
    ),
    member: t.Optional(t.Boolean({ default: false })),
  }),
  getOrganizationsIdMembershipsResponse200: t.Array(MembershipsSchema),
  getOrganizationsIdMembershipsIdmembershipParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    idMembership: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getOrganizationsIdMembershipsIdmembershipQuery: t.Object({
    member: t.Optional(t.Boolean({ default: false })),
  }),
  getOrganizationsIdMembershipsIdmembershipResponse200: MembershipsSchema,
  getOrganizationsIdPlugindataParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getOrganizationsIdPlugindataResponse200: t.Array(PluginDataSchema),
  getOrganizationsIdTagsParams: t.Object({
    id: t.Union([
      t.String(),
      t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    ]),
  }),
  getOrganizationsIdTagsResponse200: t.Array(TagSchema),
  postOrganizationsIdTagsParams: t.Object({
    id: t.Union([
      t.String(),
      t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    ]),
  }),
  postOrganizationsIdTagsResponse200: TagSchema,
  putOrganizationsIdMembersIdmemberParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    idMember: t.Union([
      t.String(),
      t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    ]),
  }),
  putOrganizationsIdMembersIdmemberQuery: t.Object({
    type: t.UnionEnum(['admin', 'normal'], { default: undefined }),
  }),
  putOrganizationsIdMembersIdmemberResponse200: MemberSchema,
  deleteOrganizationsIdMembersParams: t.Object({
    id: t.Union([
      t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
      t.String({ description: 'Name of the organization' }),
    ]),
    idMember: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  putOrganizationsIdMembersIdmemberDeactivatedParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    idMember: t.Union([
      t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
      t.String(),
    ]),
  }),
  putOrganizationsIdMembersIdmemberDeactivatedQuery: t.Object({ value: t.Boolean() }),
  postOrganizationsIdLogoParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  postOrganizationsIdLogoQuery: t.Object({ file: t.Optional(t.File()) }),
  postOrganizationsIdLogoResponse200: OrganizationSchema,
  deleteOrganizationsIdLogoParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  organizationsIdMembersIdmemberAllParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    idMember: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  deleteOrganizationsIdPrefsAssociateddomainParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  deleteOrganizationsIdPrefsOrginviterestrictParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  deleteOrganizationsIdTagsIdtagParams: t.Object({ id: t.String(), idTag: t.String() }),
  getOrganizationsIdNewbillableguestsIdboardParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    idBoard: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
} as const

export type OrganizationsModel = {
  [k in keyof typeof OrganizationsModel]: UnwrapSchema<(typeof OrganizationsModel)[k]>
}
