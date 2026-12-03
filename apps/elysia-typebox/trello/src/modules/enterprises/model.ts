import { t, type UnwrapSchema } from 'elysia'
import {
  EnterpriseAuditLogSchema,
  MemberSchema,
  MembershipSchema,
  OrganizationSchema,
  PendingOrganizationsSchema,
  TransferrableOrganizationSchema,
} from '../../components/schemas'

export const EnterprisesModel = {
  getEnterprisesIdParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getEnterprisesIdQuery: t.Object({
    fields: t.Optional(t.String({ default: 'all' })),
    members: t.Optional(t.String({ default: 'none' })),
    member_fields: t.Optional(t.String({ default: 'avatarHash, fullName, initials, username' })),
    member_filter: t.Optional(t.String({ default: 'none' })),
    member_sort: t.Optional(t.String()),
    member_sortBy: t.Optional(t.String({ default: 'none' })),
    member_sortOrder: t.Optional(t.String({ default: 'id' })),
    member_startIndex: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: '1' }),
    ),
    member_count: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: '10' }),
    ),
    organizations: t.Optional(t.String({ default: 'none' })),
    organization_fields: t.Optional(t.String({ default: 'none' })),
    organization_paid_accounts: t.Optional(t.Boolean({ default: false })),
    organization_memberships: t.Optional(t.String({ default: 'none' })),
  }),
  getEnterprisesIdAuditlogParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getEnterprisesIdAuditlogResponse200: t.Array(EnterpriseAuditLogSchema),
  getEnterprisesIdAdminsParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getEnterprisesIdAdminsQuery: t.Object({
    fields: t.Optional(t.String({ default: 'fullName, userName' })),
  }),
  getEnterprisesIdSignupurlParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getEnterprisesIdSignupurlQuery: t.Object({
    authenticate: t.Optional(t.Boolean({ default: false })),
    confirmationAccepted: t.Optional(t.Boolean({ default: false })),
    returnUrl: t.Optional(t.Union([t.String({ format: 'url', default: null }), t.Null()])),
    tosAccepted: t.Optional(t.Boolean({ default: false })),
  }),
  getEnterprisesIdSignupurlResponse200: t.Object({ signupUrl: t.Optional(t.String()) }),
  getUsersIdParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getUsersIdQuery: t.Object({
    licensed: t.Optional(t.Boolean({ default: false })),
    deactivated: t.Optional(t.Boolean({ default: false })),
    collaborator: t.Optional(t.Boolean({ default: false })),
    managed: t.Optional(t.Boolean({ default: 'none' })),
    admin: t.Optional(t.Boolean({ default: false })),
    activeSince: t.Optional(t.String({ default: 'none' })),
    inactiveSince: t.Optional(t.String({ default: 'none' })),
    search: t.Optional(t.String({ default: 'none' })),
    cursor: t.Optional(t.String({ default: 'none' })),
  }),
  getUsersIdResponse200: t.Array(MembershipSchema),
  getEnterprisesIdMembersParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getEnterprisesIdMembersQuery: t.Object({
    fields: t.Optional(t.String({ default: 'avatarHash, fullName, initials, username' })),
    filter: t.Optional(t.Union([t.String(), t.Null()])),
    sort: t.Optional(t.String()),
    sortBy: t.Optional(t.String()),
    sortOrder: t.Optional(
      t.Union([
        t.Union(
          [
            t.Literal('ascending'),
            t.Literal('descending'),
            t.Literal('asc'),
            t.Literal('desc'),
            t.Null(),
          ],
          { default: null },
        ),
        t.Null(),
      ]),
    ),
    startIndex: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 9999 })),
    count: t.Optional(t.String({ default: 'none' })),
    organization_fields: t.Optional(t.String({ default: 'displayName' })),
    board_fields: t.Optional(t.String({ default: 'name' })),
  }),
  getEnterprisesIdMembersResponse200: t.Array(MemberSchema),
  getEnterprisesIdMembersIdmemberParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    idMember: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getEnterprisesIdMembersIdmemberQuery: t.Object({
    fields: t.Optional(t.String({ default: 'avatarHash, fullName, initials, username' })),
    organization_fields: t.Optional(t.String({ default: 'displayName' })),
    board_fields: t.Optional(t.String({ default: 'name' })),
  }),
  getEnterprisesIdTransferrableOrganizationIdOrganizationParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    idOrganization: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getEnterprisesIdTransferrableBulkIdOrganizationsParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    idOrganizations: t.Array(OrganizationSchema),
  }),
  getEnterprisesIdTransferrableBulkIdOrganizationsResponse200: t.Array(
    TransferrableOrganizationSchema,
  ),
  putEnterprisesIdEnterpriseJoinRequestBulkParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  putEnterprisesIdEnterpriseJoinRequestBulkQuery: t.Object({
    idOrganizations: t.Array(OrganizationSchema),
  }),
  getEnterprisesIdClaimableOrganizationsParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getEnterprisesIdClaimableOrganizationsQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    cursor: t.Optional(t.String()),
    name: t.Optional(t.String()),
    activeSince: t.Optional(t.String()),
    inactiveSince: t.Optional(t.String()),
  }),
  getEnterprisesIdPendingOrganizationsParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getEnterprisesIdPendingOrganizationsQuery: t.Object({
    activeSince: t.Optional(t.String()),
    inactiveSince: t.Optional(t.String()),
  }),
  getEnterprisesIdPendingOrganizationsResponse200: t.Array(PendingOrganizationsSchema),
  postEnterprisesIdTokensParams: t.Object({ id: t.String() }),
  postEnterprisesIdTokensQuery: t.Object({ expiration: t.Optional(t.String({ default: 'none' })) }),
  getEnterprisesIdOrganizationsParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getEnterprisesIdOrganizationsQuery: t.Object({
    fields: t.Optional(t.UnionEnum(['id', 'name'], { default: 'all' })),
    filter: t.Optional(t.String({ default: 'all' })),
    startIndex: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 9999 })),
    count: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 100 })),
  }),
  getEnterprisesIdOrganizationsResponse200: t.Array(OrganizationSchema),
  putEnterprisesIdOrganizationsParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  putEnterprisesIdOrganizationsQuery: t.Object({ idOrganization: t.String() }),
  putEnterprisesIdOrganizationsResponse200: t.Array(OrganizationSchema),
  putEnterprisesIdMembersIdmemberLicensedParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    idMember: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  putEnterprisesIdMembersIdmemberLicensedQuery: t.Object({ value: t.Boolean() }),
  enterprisesIdMembersIdMemberDeactivatedParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    idMember: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  enterprisesIdMembersIdMemberDeactivatedQuery: t.Object({
    value: t.Boolean(),
    fields: t.Optional(t.Literal('id', { default: 'avatarHash, fullName, initials, username' })),
    organization_fields: t.Optional(t.UnionEnum(['id', 'name'], { default: 'displayName' })),
    board_fields: t.Optional(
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
        { default: 'name' },
      ),
    ),
  }),
  putEnterprisesIdAdminsIdmemberParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    idMember: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  enterprisesIdOrganizationsIdmemberParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    idMember: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  deleteEnterprisesIdOrganizationsIdorgParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    idOrg: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getEnterprisesIdOrganizationsBulkIdOrganizationsParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    idOrganizations: t.Array(OrganizationSchema),
  }),
} as const

export type EnterprisesModel = {
  [k in keyof typeof EnterprisesModel]: UnwrapSchema<(typeof EnterprisesModel)[k]>
}
