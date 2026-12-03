import { Hono } from 'hono'
import {
  getOrganizationsInvitationsHandler,
  getOrganizationsInvitationsCountHandler,
  postOrganizationsInvitationsInvitationIdAcceptHandler,
  postOrganizationsInvitationsInvitationIdDeclineHandler,
  getOrganizationsHandler,
  postOrganizationsHandler,
  patchOrganizationsOrganizationIdDefaultRegionHandler,
  getOrganizationsOrganizationIdHandler,
  deleteOrganizationsOrganizationIdHandler,
  getOrganizationsOrganizationIdUsageHandler,
  patchOrganizationsOrganizationIdQuotaHandler,
  patchOrganizationsOrganizationIdQuotaRegionIdHandler,
  postOrganizationsOrganizationIdLeaveHandler,
  postOrganizationsOrganizationIdSuspendHandler,
  postOrganizationsOrganizationIdUnsuspendHandler,
  getOrganizationsOtelConfigBySandboxAuthTokenAuthTokenHandler,
  getOrganizationsOrganizationIdOtelConfigHandler,
  putOrganizationsOrganizationIdOtelConfigHandler,
  deleteOrganizationsOrganizationIdOtelConfigHandler,
  postOrganizationsOrganizationIdSandboxDefaultLimitedNetworkEgressHandler,
  putOrganizationsOrganizationIdExperimentalConfigHandler,
  getOrganizationsOrganizationIdRolesHandler,
  postOrganizationsOrganizationIdRolesHandler,
  putOrganizationsOrganizationIdRolesRoleIdHandler,
  deleteOrganizationsOrganizationIdRolesRoleIdHandler,
  getOrganizationsOrganizationIdUsersHandler,
  postOrganizationsOrganizationIdUsersUserIdAccessHandler,
  deleteOrganizationsOrganizationIdUsersUserIdHandler,
  getOrganizationsOrganizationIdInvitationsHandler,
  postOrganizationsOrganizationIdInvitationsHandler,
  putOrganizationsOrganizationIdInvitationsInvitationIdHandler,
  postOrganizationsOrganizationIdInvitationsInvitationIdCancelHandler,
} from '../routes'

export const organizationsHandler = new Hono()
  .get(
    '/organizations/invitations',
    getOrganizationsInvitationsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/invitations/count',
    getOrganizationsInvitationsCountHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organizations/invitations/:invitationId/accept',
    postOrganizationsInvitationsInvitationIdAcceptHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organizations/invitations/:invitationId/decline',
    postOrganizationsInvitationsInvitationIdDeclineHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations',
    getOrganizationsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organizations',
    postOrganizationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/organizations/:organizationId/default-region',
    patchOrganizationsOrganizationIdDefaultRegionHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organizationId',
    getOrganizationsOrganizationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organizations/:organizationId',
    deleteOrganizationsOrganizationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organizationId/usage',
    getOrganizationsOrganizationIdUsageHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/organizations/:organizationId/quota',
    patchOrganizationsOrganizationIdQuotaHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/organizations/:organizationId/quota/:regionId',
    patchOrganizationsOrganizationIdQuotaRegionIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organizations/:organizationId/leave',
    postOrganizationsOrganizationIdLeaveHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organizations/:organizationId/suspend',
    postOrganizationsOrganizationIdSuspendHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organizations/:organizationId/unsuspend',
    postOrganizationsOrganizationIdUnsuspendHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/otel-config/by-sandbox-auth-token/:authToken',
    getOrganizationsOtelConfigBySandboxAuthTokenAuthTokenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organizationId/otel-config',
    getOrganizationsOrganizationIdOtelConfigHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organizations/:organizationId/otel-config',
    putOrganizationsOrganizationIdOtelConfigHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organizations/:organizationId/otel-config',
    deleteOrganizationsOrganizationIdOtelConfigHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organizations/:organizationId/sandbox-default-limited-network-egress',
    postOrganizationsOrganizationIdSandboxDefaultLimitedNetworkEgressHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/organizations/:organizationId/experimental-config',
    putOrganizationsOrganizationIdExperimentalConfigHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organizationId/roles',
    getOrganizationsOrganizationIdRolesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organizations/:organizationId/roles',
    postOrganizationsOrganizationIdRolesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organizations/:organizationId/roles/:roleId',
    putOrganizationsOrganizationIdRolesRoleIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organizations/:organizationId/roles/:roleId',
    deleteOrganizationsOrganizationIdRolesRoleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organizationId/users',
    getOrganizationsOrganizationIdUsersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organizations/:organizationId/users/:userId/access',
    postOrganizationsOrganizationIdUsersUserIdAccessHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organizations/:organizationId/users/:userId',
    deleteOrganizationsOrganizationIdUsersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organizations/:organizationId/invitations',
    getOrganizationsOrganizationIdInvitationsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organizations/:organizationId/invitations',
    postOrganizationsOrganizationIdInvitationsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organizations/:organizationId/invitations/:invitationId',
    putOrganizationsOrganizationIdInvitationsInvitationIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organizations/:organizationId/invitations/:invitationId/cancel',
    postOrganizationsOrganizationIdInvitationsInvitationIdCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
