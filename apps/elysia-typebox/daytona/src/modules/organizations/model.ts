import { t, type UnwrapSchema } from 'elysia'
import {
  OrganizationSchema,
  OrganizationInvitationSchema,
  OrganizationRoleSchema,
  OrganizationUserSchema,
} from '../../components/schemas'

export const OrganizationsModel = {
  listOrganizationInvitationsForAuthenticatedUserResponse200: t.Array(OrganizationInvitationSchema),
  getOrganizationInvitationsCountForAuthenticatedUserResponse200: t.Number(),
  acceptOrganizationInvitationParams: t.Object({ invitationId: t.String() }),
  declineOrganizationInvitationParams: t.Object({ invitationId: t.String() }),
  listOrganizationsResponse200: t.Array(OrganizationSchema),
  setOrganizationDefaultRegionParams: t.Object({ organizationId: t.String() }),
  getOrganizationParams: t.Object({ organizationId: t.String() }),
  deleteOrganizationParams: t.Object({ organizationId: t.String() }),
  getOrganizationUsageOverviewParams: t.Object({ organizationId: t.String() }),
  updateOrganizationQuotaParams: t.Object({ organizationId: t.String() }),
  updateOrganizationRegionQuotaParams: t.Object({
    organizationId: t.String(),
    regionId: t.String(),
  }),
  leaveOrganizationParams: t.Object({ organizationId: t.String() }),
  suspendOrganizationParams: t.Object({ organizationId: t.String() }),
  unsuspendOrganizationParams: t.Object({ organizationId: t.String() }),
  getOrganizationOtelConfigBySandboxAuthTokenParams: t.Object({ authToken: t.String() }),
  getOrganizationOtelConfigParams: t.Object({ organizationId: t.String() }),
  updateOrganizationOtelConfigParams: t.Object({ organizationId: t.String() }),
  deleteOrganizationOtelConfigParams: t.Object({ organizationId: t.String() }),
  updateSandboxDefaultLimitedNetworkEgressParams: t.Object({ organizationId: t.String() }),
  updateExperimentalConfigParams: t.Object({ organizationId: t.String() }),
  updateExperimentalConfigBody: t.Object(
    {},
    {
      example: { otel: { endpoint: 'http://otel-collector:4317', headers: { 'api-key': 'XXX' } } },
    },
  ),
  listOrganizationRolesParams: t.Object({ organizationId: t.String() }),
  listOrganizationRolesResponse200: t.Array(OrganizationRoleSchema),
  createOrganizationRoleParams: t.Object({ organizationId: t.String() }),
  updateOrganizationRoleParams: t.Object({ organizationId: t.String(), roleId: t.String() }),
  deleteOrganizationRoleParams: t.Object({ organizationId: t.String(), roleId: t.String() }),
  listOrganizationMembersParams: t.Object({ organizationId: t.String() }),
  listOrganizationMembersResponse200: t.Array(OrganizationUserSchema),
  updateAccessForOrganizationMemberParams: t.Object({
    organizationId: t.String(),
    userId: t.String(),
  }),
  deleteOrganizationMemberParams: t.Object({ organizationId: t.String(), userId: t.String() }),
  listOrganizationInvitationsParams: t.Object({ organizationId: t.String() }),
  listOrganizationInvitationsResponse200: t.Array(OrganizationInvitationSchema),
  createOrganizationInvitationParams: t.Object({ organizationId: t.String() }),
  updateOrganizationInvitationParams: t.Object({
    organizationId: t.String(),
    invitationId: t.String(),
  }),
  cancelOrganizationInvitationParams: t.Object({
    organizationId: t.String(),
    invitationId: t.String(),
  }),
} as const

export type OrganizationsModel = {
  [k in keyof typeof OrganizationsModel]: UnwrapSchema<(typeof OrganizationsModel)[k]>
}
