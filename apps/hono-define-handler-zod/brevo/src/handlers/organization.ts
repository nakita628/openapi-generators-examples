import { Hono } from 'hono'
import {
  getOrganizationActivitiesHandler,
  getOrganizationInvitedUsersHandler,
  getOrganizationRolesHandler,
  postOrganizationRolesHandler,
  getOrganizationRolesRoleIdHandler,
  putOrganizationRolesRoleIdHandler,
  deleteOrganizationRolesRoleIdHandler,
  putOrganizationUserInvitationRevokeEmailHandler,
  postOrganizationUserInvitationSendHandler,
  putOrganizationUserInvitationActionEmailHandler,
  postOrganizationUserUpdatePermissionsHandler,
  getOrganizationUserEmailPermissionsHandler,
} from '../routes'

export const organizationHandler = new Hono()
  .get(
    '/organization/activities',
    getOrganizationActivitiesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organization/invited/users',
    getOrganizationInvitedUsersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organization/roles',
    getOrganizationRolesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organization/roles',
    postOrganizationRolesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organization/roles/:roleId',
    getOrganizationRolesRoleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organization/roles/:roleId',
    putOrganizationRolesRoleIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organization/roles/:roleId',
    deleteOrganizationRolesRoleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organization/user/invitation/revoke/:email',
    putOrganizationUserInvitationRevokeEmailHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organization/user/invitation/send',
    postOrganizationUserInvitationSendHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organization/user/invitation/:action/:email',
    putOrganizationUserInvitationActionEmailHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organization/user/update/permissions',
    postOrganizationUserUpdatePermissionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organization/user/:email/permissions',
    getOrganizationUserEmailPermissionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
