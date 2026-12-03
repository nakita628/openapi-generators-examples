import { t, type UnwrapSchema } from 'elysia'
import {
  LtiCredentialsSchema,
  OrganizationInvitationSchema,
  UserDetailsAdminSchema,
} from '../../components/schemas'

export const OrganizationsModel = {
  listOrganizationInvitationsQuery: t.Object({
    role: t.Optional(t.UnionEnum(['user', 'teacher', 'admin'], { default: undefined })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 50 })),
    next: t.Optional(t.String()),
    previous: t.Optional(t.String()),
  }),
  listOrganizationInvitationsResponse200: t.Array(OrganizationInvitationSchema),
  removeOrganizationInvitationParams: t.Object({ invitation: t.String() }),
  listLtiCredentialsResponse200: t.Array(LtiCredentialsSchema),
  revokeLtiCredentialsParams: t.Object({ credentials: t.String() }),
  listOrganizationUsersQuery: t.Object({
    sort: t.Optional(t.String()),
    direction: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
    next: t.Optional(t.String()),
    previous: t.Optional(t.String()),
    role: t.Optional(t.Array(t.UnionEnum(['user', 'teacher', 'admin'], { default: undefined }))),
    q: t.Optional(t.String()),
    group: t.Optional(t.Array(t.String())),
    noActiveLicense: t.Optional(t.Boolean()),
    licenseExpirationDate: t.Optional(t.Array(t.String())),
    onlyIds: t.Optional(t.Boolean()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 25 })),
  }),
  listOrganizationUsersResponse200: t.Array(UserDetailsAdminSchema),
  countOrgaUsersQuery: t.Object({
    role: t.Optional(t.Array(t.UnionEnum(['user', 'teacher', 'admin'], { default: undefined }))),
    q: t.Optional(t.String()),
    group: t.Optional(t.Array(t.String())),
    noActiveLicense: t.Optional(t.Boolean()),
  }),
  countOrgaUsersResponse200: t.Integer({ maximum: 9007199254740991 }),
  updateOrganizationUserParams: t.Object({ user: t.String() }),
  removeOrganizationUserParams: t.Object({ user: t.String() }),
  removeOrganizationUserQuery: t.Object({ convertToIndividual: t.Optional(t.Boolean()) }),
} as const

export type OrganizationsModel = {
  [k in keyof typeof OrganizationsModel]: UnwrapSchema<(typeof OrganizationsModel)[k]>
}
